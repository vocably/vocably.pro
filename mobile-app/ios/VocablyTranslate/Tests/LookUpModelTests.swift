import XCTest
@testable import VocablyTranslateCore

@MainActor
final class LookUpModelTests: XCTestCase {
  override func setUp() {
    TestSupport.pinClock()
    TestSupport.useResources()
  }

  private func item(_ source: String, _ partOfSpeech: String = "noun") -> JSONValue {
    .object(["source": .string(source), "definitions": .array([]), "translation": "t", "partOfSpeech": .string(partOfSpeech)])
  }

  private func makeModel(text: String, storage: InMemoryStorage, cardsLimit: CardsLimit = .unlimited) -> LookUpModel {
    let api = VocablyAPI(publicBaseUrl: "https://public.test", baseUrl: "https://api.test", session: FakeServer.session())
    let deckStore = DeckStore(storage: storage, authStatus: .anonymous(id: "x"), api: api)
    return LookUpModel(
      text: text,
      storage: storage,
      api: api,
      deckStore: deckStore,
      presetStore: PresetStore(storage: storage, storageId: "anonymous"),
      cardsLimit: cardsLimit
    )
  }

  private func waitUntil(_ condition: () -> Bool) async {
    for _ in 0..<200 where !condition() {
      try? await Task.sleep(for: .milliseconds(10))
    }
  }

  func testSentenceIsAnalysedExplainedAndSplitIntoUnits() async {
    FakeServer.handler = { request in
      let body = JSONValue.parse(data: request.body)
      switch request.path {
      case "/analyze":
        XCTAssertEqual(body?["source"], "Ich sehe das Haus")
        return (200, Data(JSONValue.object([
          "source": "Ich sehe das Haus", "sourceLanguage": "de", "targetLanguage": "en",
          "detectedInputType": "sentence", "items": .array([self.item("Ich sehe das Haus", "sentence")]),
        ]).serialized().utf8))
      case "/explain":
        return (200, Data(JSONValue.object([
          "explanation": " **sehen** means to see ",
          "unitsOfSpeech": .array([.object(["headword": "sehen", "partOfSpeech": "verb"]), .object(["headword": "Haus", "partOfSpeech": "noun"])]),
        ]).serialized().utf8))
      case "/analyze-units-of-speech":
        let units = body?["unitsOfSpeech"]?.arrayValue ?? []
        return (200, Data(JSONValue.object([
          "items": .array(units.map { self.item($0["headword"]!.stringValue!, $0["partOfSpeech"]!.stringValue!) }),
          "failed": .array([]),
        ]).serialized().utf8))
      default:
        return (404, Data())
      }
    }

    let storage = InMemoryStorage([
      StorageKeys.presetSelectedLanguage: "de",
      StorageKeys.languagePairs: #"{"de":{"translationLanguage":"en","availableLanguages":["en"]}}"#,
    ])
    let model = makeModel(text: "  Ich sehe das Haus\n", storage: storage)
    XCTAssertEqual(model.preset, Preset(sourceLanguage: "de", translationLanguage: "en"))

    model.lookUp()
    await waitUntil { model.pendingUnits.isEmpty && model.unitItems.count == 2 }

    guard case .loaded(let analysis) = model.analysis else {
      return XCTFail("Not loaded: \(model.analysis)")
    }
    XCTAssertEqual(analysis.items.count, 1)
    XCTAssertEqual(model.explain, .loaded(
      explanation: "**sehen** means to see",
      unitsOfSpeech: [UnitOfSpeech(headword: "sehen", partOfSpeech: "verb"), UnitOfSpeech(headword: "Haus", partOfSpeech: "noun")]
    ))
    XCTAssertEqual(model.unitItems.map(\.source), ["sehen", "Haus"])
  }

  func testWordsAreNotExplained() async {
    FakeServer.handler = { request in
      guard request.path == "/analyze" else { return (500, Data()) }
      return (200, Data(JSONValue.object([
        "source": "Haus", "sourceLanguage": "de", "targetLanguage": "en",
        "detectedInputType": "word", "items": .array([self.item("Haus")]),
      ]).serialized().utf8))
    }

    let storage = InMemoryStorage([StorageKeys.presetSelectedLanguage: "de", StorageKeys.userMetadata("anonymous"): #"{"defaultTranslationLanguage":"en"}"#])
    let model = makeModel(text: "Haus", storage: storage)
    model.lookUp()
    await waitUntil { model.analysis != .analyzing }

    XCTAssertEqual(FakeServer.requests.map(\.path), ["/analyze"])
    XCTAssertEqual(model.explain, .empty)
  }

  func testFailedLookUp() async {
    FakeServer.handler = { _ in (500, Data()) }
    let storage = InMemoryStorage([StorageKeys.presetSelectedLanguage: "de", StorageKeys.userMetadata("anonymous"): #"{"defaultTranslationLanguage":"en"}"#])
    let model = makeModel(text: "Haus", storage: storage)
    model.lookUp()
    await waitUntil { model.analysis != .analyzing }
    XCTAssertEqual(model.analysis, .failed("HTTP 500"))
  }

  func testToggleRespectsTheCardsLimit() {
    let existing = (0..<3).map { TestSupport.card("c\($0)", source: "w\($0)") }
    let storage = InMemoryStorage([
      StorageKeys.presetSelectedLanguage: "de",
      StorageKeys.languageDecks("anonymous"): JSONValue.object(["de": .object(["deck": TestSupport.deck(cards: existing)])]).serialized(),
    ])
    let model = makeModel(text: "", storage: storage, cardsLimit: .limited(maxCards: 3, cardsPerDay: 1))

    let first = model.associatedCards([AnalysisItem(source: "Haus", definitions: [], translation: "house", partOfSpeech: "noun")], sourceLanguage: "de")[0]
    model.toggle(first)
    XCTAssertEqual(model.deckCards.count, 4)

    let second = model.associatedCards([AnalysisItem(source: "Baum", definitions: [], translation: "tree", partOfSpeech: "noun")], sourceLanguage: "de")[0]
    model.toggle(second)
    XCTAssertEqual(model.deckCards.count, 4)
    XCTAssertEqual(model.limitReached, [second.id])

    // Removing is always allowed
    let added = model.associatedCards([AnalysisItem(source: "Haus", definitions: [], translation: "house", partOfSpeech: "noun")], sourceLanguage: "de")[0]
    XCTAssertNotNil(added.cardId)
    model.toggle(added)
    XCTAssertEqual(model.deckCards.count, 3)
  }

  func testChangingTheSourceLanguagePicksItsTranslationLanguage() {
    FakeServer.handler = { _ in (500, Data()) }
    let storage = InMemoryStorage([
      StorageKeys.presetSelectedLanguage: "de",
      StorageKeys.languagePairs: #"{"de":{"translationLanguage":"en","availableLanguages":["en"]},"fr":{"translationLanguage":"uk","availableLanguages":["uk"]}}"#,
    ])
    let model = makeModel(text: "", storage: storage)
    model.setSourceLanguage("fr")
    XCTAssertEqual(model.preset, Preset(sourceLanguage: "fr", translationLanguage: "uk"))
    XCTAssertEqual(storage.values[StorageKeys.presetSelectedLanguage], "fr")

    model.setTranslationLanguage("pl")
    XCTAssertEqual(PresetStore(storage: storage, storageId: "anonymous").availableTranslationLanguages(for: "fr"), ["pl", "uk"])
  }
}
