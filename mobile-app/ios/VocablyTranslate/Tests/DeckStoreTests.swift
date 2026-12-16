import XCTest
@testable import VocablyTranslateCore

@MainActor
final class DeckStoreTests: XCTestCase {
  private var remoteDeck: JSONValue = .null
  private var savedDecks: [JSONValue] = []
  /// `nil` stands for a missing extras file
  private var remoteExtras: JSONValue?
  private var savedExtras: [JSONValue] = []
  private var failExtras = false
  private var stores: [DeckStore] = []

  override func tearDown() async throws {
    // Let the syncs the changes started finish before the next test
    for store in stores {
      await store.scheduledSync?.value
    }
    stores = []
  }

  override func setUp() async throws {
    TestSupport.pinClock()
    remoteDeck = DeckSerializer.serialize(TestSupport.deck(cards: [TestSupport.card("remote", source: "Baum")]))
    savedDecks = []
    remoteExtras = nil
    savedExtras = []
    failExtras = false

    FakeServer.handler = { [unowned self] request in
      if request.path == "/files/language-extras-de.json", self.failExtras {
        return (500, Data())
      }
      switch (request.method, request.path) {
      case ("GET", "/files/language-extras-de.json"):
        // A missing user file is an empty 204
        guard let extras = self.remoteExtras else { return (204, Data()) }
        return (200, Data(extras.serialized().utf8))
      case ("PUT", "/files/language-extras-de.json"):
        let extras = JSONValue.parse(data: request.body)!
        self.savedExtras.append(extras)
        self.remoteExtras = extras
        return (200, Data())
      case ("GET", "/languages/de"):
        return (200, Data(self.remoteDeck.serialized().utf8))
      case ("PUT", "/languages/de"):
        let deck = JSONValue.parse(data: request.body)!
        self.savedDecks.append(deck)
        self.remoteDeck = deck
        return (200, Data())
      default:
        return (404, Data())
      }
    }
  }

  private func makeStore(storage: KeyValueStorage, status: AuthStatus) -> DeckStore {
    var api = VocablyAPI(publicBaseUrl: "https://public.test", baseUrl: "https://api.test", session: FakeServer.session())
    api.idToken = { _ in "token" }
    let store = DeckStore(storage: storage, authStatus: status, api: api)
    stores.append(store)
    return store
  }

  private func associated(source: String) -> AssociatedCard {
    let card = Cards.makeCards(
      items: [AnalysisItem(source: source, definitions: ["def"], translation: "t", partOfSpeech: "noun")],
      sourceLanguage: "de"
    )[0]
    return AssociatedCard(cardId: nil, card: card)
  }

  func testAddStoresCardQueuesTransformationAndSelectsLanguage() async {
    let storage = InMemoryStorage()
    let store = makeStore(storage: storage, status: .loggedIn(sub: "sub"))

    let id = store.add(associated(source: "Haus"))

    let cards = store.cards(language: "de")
    XCTAssertEqual(cards.map { $0["id"]?.stringValue }, [id])
    XCTAssertEqual(cards.first?["data"]?["eFactor"], 2.5)
    XCTAssertEqual(store.loadTransformations()["de"]?.first?["type"], "addCard")
    XCTAssertEqual(storage.values[StorageKeys.selectedLanguage], "de")
    XCTAssertEqual(store.loadDecks()["de"]?["status"], "initial")
  }

  func testAddAppliesLastUsedTags() {
    let tag = TestSupport.tag("t", title: "Food")
    let storage = InMemoryStorage([
      StorageKeys.languageDecks("sub"): JSONValue.object(["de": .object(["status": "loaded", "deck": TestSupport.deck(tags: [tag]), "selectedTags": .array([]), "noTags": false])]).serialized(),
      StorageKeys.lastUsedTagIds: #"["t","gone"]"#,
    ])
    let store = makeStore(storage: storage, status: .loggedIn(sub: "sub"))

    store.add(associated(source: "Brot"))

    XCTAssertEqual(store.cards(language: "de").first?["data"]?["tags"], .array([tag]))
  }

  func testAnonymousUsersKeepCardsLocally() async {
    let storage = InMemoryStorage()
    let store = makeStore(storage: storage, status: .anonymous(id: "x"))

    store.add(associated(source: "Haus"))
    await store.scheduledSync?.value
    await store.sync()

    XCTAssertEqual(store.cards(language: "de").count, 1)
    XCTAssertNotNil(storage.values[StorageKeys.languageDecks("anonymous")])
    XCTAssertNil(storage.values[StorageKeys.transformations("anonymous")])
    XCTAssertTrue(FakeServer.requests.isEmpty)
  }

  func testSyncReplaysTransformationsOnTheRemoteDeck() async {
    let storage = InMemoryStorage()
    let store = makeStore(storage: storage, status: .loggedIn(sub: "sub"))

    let id = store.add(associated(source: "Haus"))
    await store.scheduledSync?.value

    XCTAssertEqual(savedDecks.count, 1)
    let saved = savedDecks[0]
    XCTAssertEqual(saved["cards"]?.arrayValue?.map { $0["id"]?.stringValue }, ["remote", id])
    // Serialized for the API: tag ids instead of tags
    XCTAssertEqual(saved["cards"]?.arrayValue?.last?["data"]?["tagIds"], .array([]))
    XCTAssertEqual(saved["cards"]?.arrayValue?.first?["data"]?["futureField"]?["nested"], true)
    XCTAssertEqual(store.loadTransformations()["de"], [])
    XCTAssertEqual(FakeServer.requests.first?.headers["Authorization"], "Bearer token")
  }

  func testFailedSyncKeepsTheQueue() async {
    FakeServer.handler = { _ in (500, Data()) }
    let storage = InMemoryStorage()
    let store = makeStore(storage: storage, status: .loggedIn(sub: "sub"))

    store.add(associated(source: "Haus"))
    await store.scheduledSync?.value

    XCTAssertEqual(store.loadTransformations()["de"]?.count, 1)
  }

  func testRemovingSyncedKeepsTransformationsAddedDuringTheSync() {
    let a: JSONValue = .object(["type": "removeCard", "id": "a"])
    let b: JSONValue = .object(["type": "removeCard", "id": "b"])
    let c: JSONValue = .object(["type": "removeCard", "id": "c"])
    XCTAssertEqual(DeckStore.removingSynced([a, b], from: [a, b, c]), [c])
    // The app synced them already
    XCTAssertEqual(DeckStore.removingSynced([a, b], from: [c]), [c])
  }

  func testRemoveAndSetTags() async {
    let tag = TestSupport.tag("t", title: "Food")
    let storage = InMemoryStorage([
      StorageKeys.languageDecks("sub"): JSONValue.object(["de": .object(["status": "loaded", "deck": TestSupport.deck(cards: [TestSupport.card("a", source: "Brot")], tags: [tag]), "selectedTags": .array([])])]).serialized(),
    ])
    let store = makeStore(storage: storage, status: .loggedIn(sub: "sub"))

    store.setTags(cardId: "a", language: "de", tags: [Tag(json: tag)])
    XCTAssertEqual(store.cards(language: "de").first?["data"]?["tags"], .array([tag]))
    XCTAssertEqual(storage.values[StorageKeys.lastUsedTagIds], #"["t"]"#)

    store.remove(cardId: "a", language: "de")
    XCTAssertEqual(store.cards(language: "de"), [])
    XCTAssertEqual(store.loadTransformations()["de"]?.map { $0["type"] }, ["updateCard", "removeCard"])
  }

  func testRefreshReplacesTheLocalDeckWithTheRemoteOne() async {
    let storage = InMemoryStorage([
      StorageKeys.languageDecks("sub"): JSONValue.object(["de": .object(["status": "loaded", "deck": TestSupport.deck(), "selectedTags": .array(["keep"])])]).serialized(),
    ])
    let store = makeStore(storage: storage, status: .loggedIn(sub: "sub"))

    await store.refresh(language: "de")

    XCTAssertEqual(store.cards(language: "de").map { $0["id"]?.stringValue }, ["remote"])
    XCTAssertEqual(store.loadDecks()["de"]?["selectedTags"], .array(["keep"]))
  }

  // MARK: Card extras

  private static let extrasPath = "/files/language-extras-de.json"

  private static func extras(_ entries: [String: JSONValue]) -> JSONValue {
    .object(["cards": .object(entries.mapValues { .object(["extra": $0]) })])
  }

  private func card(_ id: String, source: String, extra: JSONValue? = nil) -> JSONValue {
    var card = TestSupport.card(id, source: source)
    if let extra {
      card["data"]?["extra"] = extra
    }
    return card
  }

  /// A local deck and a queue, as the app leaves them
  private func storage(cards: [JSONValue], queue: [JSONValue] = []) -> InMemoryStorage {
    InMemoryStorage([
      StorageKeys.languageDecks("sub"): JSONValue.object(["de": .object(["status": "loaded", "deck": TestSupport.deck(cards: cards), "selectedTags": .array([])])]).serialized(),
      StorageKeys.transformations("sub"): JSONValue.object(["de": .array(queue)]).serialized(),
    ])
  }

  private func requested(_ method: String, _ path: String) -> Bool {
    FakeServer.requests.contains { $0.method == method && $0.path == path }
  }

  func testSyncSavesAnExtraOnlyUpdateToTheExtrasFile() async {
    remoteExtras = Self.extras(["other": .object(["sideA": "from another device"])])
    let update = DeckTransformations.updateCard(id: "remote", data: .object(["extra": .object(["sideA": "A"])]))
    let store = makeStore(storage: storage(cards: [card("remote", source: "Baum")], queue: [update]), status: .loggedIn(sub: "sub"))

    await store.sync()

    XCTAssertEqual(remoteExtras, Self.extras([
      "other": .object(["sideA": "from another device"]),
      "remote": .object(["sideA": "A"]),
    ]))
    XCTAssertFalse(requested("PUT", "/languages/de"))
    XCTAssertEqual(store.loadTransformations()["de"], [])
  }

  func testSyncKeepsExtrasOutOfTheDeckFile() async {
    let added = card("new", source: "Haus", extra: .object(["sideA": "A"]))
    let queue = [
      DeckTransformations.addCard(added),
      DeckTransformations.updateCard(id: "remote", data: .object(["translation": "tree", "extra": .object(["sideB": "B"])])),
    ]
    let store = makeStore(storage: storage(cards: [], queue: queue), status: .loggedIn(sub: "sub"))

    await store.sync()

    let savedCards = savedDecks.last?["cards"]?.arrayValue ?? []
    XCTAssertEqual(savedCards.map { $0["id"]?.stringValue }, ["remote", "new"])
    XCTAssertTrue(savedCards.allSatisfy { $0["data"]?["extra"] == nil })
    XCTAssertEqual(savedCards.first?["data"]?["translation"], "tree")
    XCTAssertEqual(remoteExtras, Self.extras([
      "new": .object(["sideA": "A"]),
      "remote": .object(["sideB": "B"]),
    ]))
    XCTAssertEqual(store.loadTransformations()["de"], [])
  }

  func testRemovalPrunesTheExtrasOfCardsThatAreGone() async {
    remoteExtras = Self.extras([
      "remote": .object(["sideA": "R"]),
      "keep": .object(["sideA": "K"]),
      "orphan": .object(["sideA": "O"]),
    ])
    remoteDeck = DeckSerializer.serialize(TestSupport.deck(cards: [
      TestSupport.card("remote", source: "Baum"),
      TestSupport.card("keep", source: "Haus"),
    ]))
    let store = makeStore(storage: storage(cards: [], queue: [DeckTransformations.removeCard(id: "remote")]), status: .loggedIn(sub: "sub"))

    await store.sync()

    XCTAssertEqual(remoteExtras, Self.extras(["keep": .object(["sideA": "K"])]))
  }

  func testRemovingACardWithoutAnExtraLeavesTheExtrasFileAlone() async {
    remoteExtras = Self.extras(["remote": .object(["sideA": "R"])])
    remoteDeck = DeckSerializer.serialize(TestSupport.deck(cards: [
      TestSupport.card("remote", source: "Baum"),
      TestSupport.card("plain", source: "Haus"),
    ]))
    let store = makeStore(storage: storage(cards: [], queue: [DeckTransformations.removeCard(id: "plain")]), status: .loggedIn(sub: "sub"))

    await store.sync()

    XCTAssertTrue(requested("PUT", "/languages/de"))
    XCTAssertFalse(requested("PUT", Self.extrasPath))
    XCTAssertEqual(store.loadTransformations()["de"], [])
  }

  func testFailedExtrasSaveKeepsTheBatchQueued() async {
    failExtras = true
    let queue = [DeckTransformations.addCard(card("new", source: "Haus", extra: .object(["sideA": "A"])))]
    let store = makeStore(storage: storage(cards: [], queue: queue), status: .loggedIn(sub: "sub"))

    await store.sync()
    XCTAssertEqual(store.loadTransformations()["de"]?.count, 1)

    failExtras = false
    await store.sync()

    XCTAssertEqual(store.loadTransformations()["de"], [])
    XCTAssertEqual(remoteDeck["cards"]?.arrayValue?.map { $0["id"]?.stringValue }, ["remote", "new"])
    XCTAssertEqual(remoteExtras, Self.extras(["new": .object(["sideA": "A"])]))
  }

  func testRefreshMergesTheRemoteExtras() async {
    remoteExtras = Self.extras([
      "remote": .object(["synonyms": .array(["Gehölz"])]),
      "gone": .object(["sideA": "A"]),
    ])
    let store = makeStore(storage: storage(cards: []), status: .loggedIn(sub: "sub"))

    await store.refresh(language: "de")

    let cards = store.cards(language: "de")
    XCTAssertEqual(cards.map { $0["id"]?.stringValue }, ["remote"])
    XCTAssertEqual(cards.first?["data"]?["extra"], .object(["synonyms": .array(["Gehölz"])]))
  }

  func testRefreshKeepsTheLocalExtrasWhenTheExtrasCannotBeLoaded() async {
    failExtras = true
    let store = makeStore(storage: storage(cards: [card("remote", source: "Baum", extra: .object(["sideA": "local"]))]), status: .loggedIn(sub: "sub"))

    await store.refresh(language: "de")

    XCTAssertEqual(store.cards(language: "de").first?["data"]?["extra"], .object(["sideA": "local"]))
  }
}

final class AuthTokenProviderTests: XCTestCase {
  private let clientId = "client"
  private let prefix = "CognitoIdentityServiceProvider.client"

  override func setUp() {
    TestSupport.pinClock()
  }

  /// An unsigned JWT with the given expiry
  private func token(exp: TimeInterval, iat: TimeInterval = 1_796_806_800) -> String {
    let payload = JSONValue.object(["exp": .number(exp), "iat": .number(iat)]).serialized()
    let encoded = Data(payload.utf8).base64EncodedString()
      .replacingOccurrences(of: "+", with: "-")
      .replacingOccurrences(of: "/", with: "_")
      .replacingOccurrences(of: "=", with: "")
    return "eyJhbGciOiJub25lIn0.\(encoded).sig"
  }

  private func storage(idToken: String, refreshToken: String? = "refresh") -> InMemoryStorage {
    var collection = [
      "\(prefix).LastAuthUser": "user",
      "\(prefix).user.idToken": idToken,
      "\(prefix).user.accessToken": "access",
    ]
    collection["\(prefix).user.refreshToken"] = refreshToken
    let data = try! JSONEncoder().encode(collection)
    return InMemoryStorage([StorageKeys.auth: String(decoding: data, as: UTF8.self)])
  }

  func testReturnsAValidToken() async throws {
    let valid = token(exp: AppClock.now().timeIntervalSince1970 + 3600)
    let provider = AuthTokenProvider(storage: storage(idToken: valid), clientId: clientId, region: "eu-central-1", session: FakeServer.session())
    let result = try await provider.idToken()
    XCTAssertEqual(result, valid)
    XCTAssertTrue(FakeServer.requests.isEmpty)
  }

  func testRefreshesAnExpiredTokenAndStoresTheResult() async throws {
    let newIdToken = token(exp: AppClock.now().timeIntervalSince1970 + 3600)
    let newAccessToken = token(exp: AppClock.now().timeIntervalSince1970 + 3600)
    FakeServer.handler = { request in
      guard request.headers["X-Amz-Target"] == "AWSCognitoIdentityProviderService.GetTokensFromRefreshToken" else {
        return (400, Data())
      }
      let body = JSONValue.object(["AuthenticationResult": .object([
        "IdToken": .string(newIdToken),
        "AccessToken": .string(newAccessToken),
        "RefreshToken": "rotated",
      ])])
      return (200, Data(body.serialized().utf8))
    }

    let storage = storage(idToken: token(exp: AppClock.now().timeIntervalSince1970 - 10))
    let provider = AuthTokenProvider(storage: storage, clientId: clientId, region: "eu-central-1", session: FakeServer.session())

    let result = try await provider.idToken()
    XCTAssertEqual(result, newIdToken)

    let sent = JSONValue.parse(data: FakeServer.requests[0].body)
    XCTAssertEqual(sent?["ClientId"], "client")
    XCTAssertEqual(sent?["RefreshToken"], "refresh")

    let stored = JSONValue.parse(storage.values[StorageKeys.auth]!)
    XCTAssertEqual(stored?["\(prefix).user.idToken"]?.stringValue, newIdToken)
    XCTAssertEqual(stored?["\(prefix).user.refreshToken"], "rotated")
    XCTAssertEqual(stored?["\(prefix).LastAuthUser"], "user")
  }

  func testRejectedRefreshTokenMeansLoggedOut() async {
    FakeServer.handler = { _ in (400, Data(#"{"__type":"NotAuthorizedException"}"#.utf8)) }
    let provider = AuthTokenProvider(
      storage: storage(idToken: token(exp: 0)), clientId: clientId, region: "eu-central-1", session: FakeServer.session()
    )
    do {
      _ = try await provider.idToken()
      XCTFail("Expected an error")
    } catch {
      XCTAssertEqual(error as? AuthTokenError, .loggedOut)
    }
  }

  func testMissingRefreshTokenMeansLoggedOut() async {
    let provider = AuthTokenProvider(
      storage: storage(idToken: token(exp: 0), refreshToken: nil), clientId: clientId, region: "eu-central-1", session: FakeServer.session()
    )
    do {
      _ = try await provider.idToken()
      XCTFail("Expected an error")
    } catch {
      XCTAssertEqual(error as? AuthTokenError, .loggedOut)
    }
  }
}
