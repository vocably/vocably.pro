import XCTest
@testable import VocablyTranslateCore

final class DeckTransformationsTests: XCTestCase {
  override func setUp() {
    TestSupport.pinClock()
  }

  func testAddCardSkipsExistingIds() {
    let card = TestSupport.card("a", source: "Haus")
    let deck = DeckTransformations.apply(TestSupport.deck(cards: [card]), DeckTransformations.addCard(card))
    XCTAssertEqual(deck["cards"]?.arrayValue?.count, 1)

    let other = TestSupport.card("b", source: "Baum")
    let deck2 = DeckTransformations.apply(deck, DeckTransformations.addCard(other))
    XCTAssertEqual(deck2["cards"]?.arrayValue?.map { $0["id"] }, ["a", "b"])
  }

  func testUpdateCardMergesDataAndKeepsUnknownFields() {
    let deck = DeckTransformations.apply(
      TestSupport.deck(cards: [TestSupport.card("a", source: "Haus")]),
      DeckTransformations.updateCard(id: "a", data: .object(["translation": "house"]))
    )
    let card = deck["cards"]?.arrayValue?.first
    XCTAssertEqual(card?["data"]?["translation"], "house")
    XCTAssertEqual(card?["data"]?["source"], "Haus")
    XCTAssertEqual(card?["data"]?["futureField"]?["nested"], true)
    XCTAssertEqual(card?["updated"]?.numberValue, Double(AppClock.nowMs()))
  }

  func testRemoveCard() {
    let deck = DeckTransformations.apply(
      TestSupport.deck(cards: [TestSupport.card("a", source: "Haus"), TestSupport.card("b", source: "Baum")]),
      DeckTransformations.removeCard(id: "a")
    )
    XCTAssertEqual(deck["cards"]?.arrayValue?.map { $0["id"] }, ["b"])
  }

  func testUpdateAndRemoveTagCascadeToCards() {
    let tag = TestSupport.tag("t", title: "Food")
    let deck = TestSupport.deck(cards: [TestSupport.card("a", source: "Brot", tags: [tag])], tags: [tag])

    let updated = DeckTransformations.apply(deck, .object(["type": "updateTag", "id": "t", "data": .object(["title": "Meals"])]))
    XCTAssertEqual(updated["tags"]?.arrayValue?.first?["data"]?["title"], "Meals")
    XCTAssertEqual(updated["cards"]?.arrayValue?.first?["data"]?["tags"]?.arrayValue?.first?["data"]?["title"], "Meals")

    let removed = DeckTransformations.apply(updated, .object(["type": "removeTag", "id": "t"]))
    XCTAssertEqual(removed["tags"]?.arrayValue, [])
    XCTAssertEqual(removed["cards"]?.arrayValue?.first?["data"]?["tags"]?.arrayValue, [])
  }

  func testUpdateUnknownTagLeavesDeckUnchanged() {
    let deck = TestSupport.deck(tags: [TestSupport.tag("t", title: "Food")])
    XCTAssertEqual(DeckTransformations.apply(deck, .object(["type": "updateTag", "id": "x", "data": .object([:])])), deck)
  }
}

final class DeckSerializerTests: XCTestCase {
  func testRoundTrip() {
    let tag = TestSupport.tag("t", title: "Food")
    let deck = TestSupport.deck(cards: [TestSupport.card("a", source: "Brot", tags: [tag])], tags: [tag])

    let serialized = DeckSerializer.serialize(deck)
    let card = serialized["cards"]?.arrayValue?.first
    XCTAssertNil(card?["data"]?["tags"])
    XCTAssertEqual(card?["data"]?["tagIds"], .array(["t"]))

    XCTAssertEqual(DeckSerializer.deserialize(serialized), deck)
  }

  func testDeserializeDropsUnknownTagIdsAndDefaultsSettings() {
    let serialized: JSONValue = .object([
      "language": "de",
      "cards": .array([.object(["id": "a", "created": 1, "data": .object(["source": "Brot", "tagIds": .array(["missing"])])])]),
    ])
    let deck = DeckSerializer.deserialize(serialized)
    XCTAssertEqual(deck["cards"]?.arrayValue?.first?["data"]?["tags"], .array([]))
    XCTAssertEqual(deck["tags"], .array([]))
    XCTAssertEqual(deck["settings"], .object([:]))
  }
}

final class CardsTests: XCTestCase {
  override func setUp() {
    TestSupport.pinClock()
  }

  func testMakeCards() {
    let item = AnalysisItem(
      source: "Haus", ipa: "haʊ̯s", definitions: ["a building", "a home"], examples: ["Das Haus ist groß."],
      translation: "house", partOfSpeech: "noun", g: "n", pluralForm: "Häuser", frequency: 8
    )
    let card = Cards.makeCards(items: [item], sourceLanguage: "de")[0]
    XCTAssertEqual(card["language"], "de")
    XCTAssertEqual(card["definition"], "* a building\n* a home")
    XCTAssertEqual(card["example"], "Das Haus ist groß.")
    XCTAssertEqual(card["g"], "n")
    XCTAssertEqual(card["frequency"], 8)
    XCTAssertEqual(card["tags"], .array([]))
    XCTAssertNil(card["tense"])
  }

  func testAssociateMatchesCaseInsensitiveSourceAndPartOfSpeech() {
    let tag = TestSupport.tag("t", title: "Food")
    let existing = [TestSupport.card("a", source: "haus", tags: [tag])]
    let cards = Cards.makeCards(
      items: [
        AnalysisItem(source: "Haus", definitions: [], translation: "house", partOfSpeech: "noun"),
        AnalysisItem(source: "Haus", definitions: [], translation: "house", partOfSpeech: "verb"),
      ],
      sourceLanguage: "de"
    )
    let associated = Cards.associate(cards, existing: existing)
    XCTAssertEqual(associated[0].cardId, "a")
    XCTAssertEqual(associated[0].tags, [tag])
    XCTAssertNil(associated[1].cardId)
  }

  func testSrsItemAndItemCreation() {
    let srs = Cards.createSrsItem()
    // 2026-12-09T00:00:00Z
    XCTAssertEqual(srs["dueDate"], .number(1_796_774_400_000))
    XCTAssertEqual(srs["eFactor"], 2.5)

    let item = Cards.makeItem(data: .object([:]))
    XCTAssertEqual(item["id"]?.stringValue?.count, 5)
    XCTAssertEqual(item["created"], .number(Double(AppClock.nowMs())))
  }

  func testTextHelpers() {
    XCTAssertEqual(TextHelpers.explode("* one \n\n* two"), ["one", "two"])
    XCTAssertEqual(TextHelpers.sanitizeTranscript("/[haʊ̯s]/"), "haʊ̯s")
    XCTAssertFalse(TextHelpers.isGoodPlural("n/a"))
    XCTAssertTrue(TextHelpers.isGoodPlural("Häuser"))
  }

  func testJSONNumbersStayIntegers() {
    XCTAssertEqual(JSONValue.object(["created": .number(1_796_810_400_000)]).serialized(), #"{"created":1796810400000}"#)
    XCTAssertEqual(JSONValue.number(2.5).serialized(), "2.5")
  }
}

final class PresetTests: XCTestCase {
  override func setUp() {
    TestSupport.useResources()
  }

  func testInitialPresetUsesStoredPairs() {
    let storage = InMemoryStorage([
      StorageKeys.presetSelectedLanguage: "de",
      StorageKeys.languagePairs: #"{"fr":{"translationLanguage":"en","availableLanguages":["en"]},"de":{"translationLanguage":"uk","availableLanguages":["uk","ru"]}}"#,
    ])
    let store = PresetStore(storage: storage, storageId: "sub")
    XCTAssertEqual(store.initialPreset(), Preset(sourceLanguage: "de", translationLanguage: "uk"))
  }

  func testFallsBackToDashboardLanguageAndDefaultTranslationLanguage() {
    let storage = InMemoryStorage([
      StorageKeys.selectedLanguage: "es",
      StorageKeys.userMetadata("sub"): #"{"defaultTranslationLanguage":"pl"}"#,
      StorageKeys.languagePairs: #"{"fr":{"translationLanguage":"en","availableLanguages":["en"]}}"#,
    ])
    XCTAssertEqual(PresetStore(storage: storage, storageId: "sub").initialPreset(), Preset(sourceLanguage: "es", translationLanguage: "pl"))
  }

  func testFallsBackToTheFirstLanguagePair() {
    let storage = InMemoryStorage([
      StorageKeys.selectedLanguage: "es",
      StorageKeys.languagePairs: #"{"it":{"translationLanguage":"ru","availableLanguages":["ru"]},"fr":{"translationLanguage":"en","availableLanguages":["en"]}}"#,
    ])
    XCTAssertEqual(PresetStore(storage: storage, storageId: "sub").initialPreset().translationLanguage, "ru")
  }

  func testUpdateLanguagePairsKeepsThreeMostRecent() {
    let pairs: [String: JSONValue] = [
      "de": .object(["translationLanguage": "en", "availableLanguages": .array(["en", "ru", "uk"])]),
    ]
    let updated = PresetStore.updateLanguagePairs(pairs, preset: Preset(sourceLanguage: "de", translationLanguage: "pl"))
    XCTAssertEqual(updated["de"]?["translationLanguage"], "pl")
    XCTAssertEqual(updated["de"]?["availableLanguages"], .array(["pl", "en", "ru"]))

    XCTAssertEqual(PresetStore.updateLanguagePairs(pairs, preset: Preset(sourceLanguage: "de", translationLanguage: "en")), pairs)
    XCTAssertEqual(PresetStore.updateLanguagePairs(pairs, preset: Preset(sourceLanguage: "xx", translationLanguage: "en")), pairs)
  }

  func testSaveStoresSelectedLanguageAndPairs() {
    let storage = InMemoryStorage()
    let store = PresetStore(storage: storage, storageId: "sub")
    store.save(Preset(sourceLanguage: "de", translationLanguage: "en"), previous: nil)
    XCTAssertEqual(storage.values[StorageKeys.presetSelectedLanguage], "de")
    XCTAssertEqual(store.languagePairs["de"]?["translationLanguage"], "en")
  }
}

final class I18nTests: XCTestCase {
  override func setUp() {
    TestSupport.useResources()
  }

  func testParseLocale() {
    XCTAssertEqual(I18n.parseLocale("zh-Hant-HK"), "zh-TW")
    XCTAssertEqual(I18n.parseLocale("zh-Hans-TW"), "zh")
    XCTAssertEqual(I18n.parseLocale("zh-TW"), "zh-TW")
    XCTAssertEqual(I18n.parseLocale("zh-CN"), "zh")
    XCTAssertEqual(I18n.parseLocale("pt-BR"), "pt")
  }

  func testDetectLocalePrefersTheAppOverride() {
    let storage = InMemoryStorage([StorageKeys.appLocaleOverride: "cs"])
    XCTAssertEqual(I18n.detectLocale(storage: storage, preferredLanguages: ["de-DE", "uk-UA"]), "cs")
    XCTAssertEqual(I18n.detectLocale(storage: InMemoryStorage(), preferredLanguages: ["de-DE", "uk-UA"]), "uk")
    XCTAssertEqual(I18n.detectLocale(storage: nil, preferredLanguages: ["de-DE"]), "en")
  }

  func testTranslationsComeFromTheAppLocales() {
    let i18n = I18n(locale: "uk")
    XCTAssertEqual(i18n.t("common.done"), "Готово")
    XCTAssertEqual(Languages.name("de", i18n: I18n(locale: "en")), "German")
    XCTAssertEqual(I18n(locale: "en").t("common.plural", ["value": "Häuser"]), "(plural: Häuser)")
  }

  func testPluralCategories() {
    XCTAssertEqual(I18n.pluralCategory(21, locale: "ru"), "one")
    XCTAssertEqual(I18n.pluralCategory(22, locale: "uk"), "few")
    XCTAssertEqual(I18n.pluralCategory(12, locale: "pl"), "many")
    XCTAssertEqual(I18n.pluralCategory(5, locale: "cs"), "other")
    XCTAssertEqual(I18n.pluralCategory(5, locale: "zh"), "other")
  }
}

final class JWTTests: XCTestCase {
  func testExpiry() {
    // {"exp":1796810400,"iat":1796806800}
    let token = "eyJhbGciOiJub25lIn0.eyJleHAiOjE3OTY4MTA0MDAsImlhdCI6MTc5NjgwNjgwMH0.sig"
    XCTAssertEqual(JWT.expiry(of: token), Date(timeIntervalSince1970: 1_796_810_400))
    XCTAssertEqual(JWT.issuedAt(of: token), Date(timeIntervalSince1970: 1_796_806_800))
    XCTAssertNil(JWT.expiry(of: "garbage"))
  }
}
