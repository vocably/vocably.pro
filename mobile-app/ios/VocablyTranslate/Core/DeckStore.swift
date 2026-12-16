import Foundation

/// Swift port of the card operations and the background synchronisation in
/// packages/decks/src/DecksStore.ts (used by
/// mobile-app/src/languages/LanguagesContainer.tsx).
///
/// Every change is applied to the locally stored deck right away and queued as
/// a transformation. `sync()` replays the queue on top of the remote deck and
/// saves it. Anonymous users keep their decks on the device only: nothing is
/// queued or synced.
///
/// All state lives in the shared MMKV storage, so the app sees every change
/// and finishes the sync if the extension is closed before it's done.
@MainActor
final class DeckStore {
  private let storage: KeyValueStorage
  private let authStatus: AuthStatus
  private let api: VocablyAPI
  private var isSyncing = false
  /// The sync started by the last change, see `transform`
  private(set) var scheduledSync: Task<Void, Never>?

  init(storage: KeyValueStorage, authStatus: AuthStatus, api: VocablyAPI) {
    self.storage = storage
    self.authStatus = authStatus
    self.api = api
  }

  private var storageId: String? { authStatus.storageId }

  // MARK: Storage

  /// `loadDecksFromStorage`: `{ [language]: LanguageContainerDeck }`
  func loadDecks() -> [String: JSONValue] {
    guard let storageId else { return [:] }
    return storage.json(forKey: StorageKeys.languageDecks(storageId))?.objectValue ?? [:]
  }

  private func saveDecks(_ decks: [String: JSONValue]) {
    guard let storageId else { return }
    storage.setJSON(.object(decks), forKey: StorageKeys.languageDecks(storageId))
  }

  /// `loadTransformationsFromStorage`: `{ [language]: LanguageDeckTransformation[] }`
  func loadTransformations() -> [String: [JSONValue]] {
    guard let storageId else { return [:] }
    let collection = storage.json(forKey: StorageKeys.transformations(storageId))?.objectValue ?? [:]
    return collection.mapValues { $0.arrayValue ?? [] }
  }

  private func saveTransformations(_ collection: [String: [JSONValue]]) {
    guard let storageId, !authStatus.isAnonymous else { return }
    storage.setJSON(.object(collection.mapValues { .array($0) }), forKey: StorageKeys.transformations(storageId))
  }

  /// The cards of a language deck
  func cards(language: String) -> [JSONValue] {
    loadDecks()[language]?["deck"]?["cards"]?.arrayValue ?? []
  }

  /// The tags of a language deck
  func tags(language: String) -> [Tag] {
    (loadDecks()[language]?["deck"]?["tags"]?.arrayValue ?? []).map(Tag.init(json:))
  }

  /// `createDefaultLanguageDeck`
  static func defaultDeck(language: String) -> JSONValue {
    .object([
      "language": .string(language),
      "cards": .array([]),
      "tags": .array([]),
      "settings": .object(["hideDefinitions": false]),
    ])
  }

  private func container(language: String, in decks: [String: JSONValue]) -> JSONValue {
    decks[language] ?? .object([
      "status": "initial",
      "deck": Self.defaultDeck(language: language),
      "selectedTags": .array([]),
    ])
  }

  /// Applies a transformation locally and queues it for the sync, the common
  /// part of `addCard`, `updateCard`, `removeCard`, `addTag`.
  private func transform(language: String, _ transformation: JSONValue) {
    // Read fresh: the app may have changed the decks since the last call
    var decks = loadDecks()
    var container = container(language: language, in: decks)
    container["deck"] = DeckTransformations.apply(container["deck"] ?? Self.defaultDeck(language: language), transformation)
    decks[language] = container
    saveDecks(decks)

    var transformations = loadTransformations()
    transformations[language, default: []].append(transformation)
    saveTransformations(transformations)

    let previous = scheduledSync
    scheduledSync = Task {
      await previous?.value
      await self.sync()
    }
  }

  // MARK: Operations

  /// `useAnalyzeOperations().onAdd` + `useLanguageDeck().add` + `DecksStore.addCard`.
  /// Returns the new card id.
  @discardableResult
  func add(_ associated: AssociatedCard) -> String {
    let language = associated.language

    if let id = associated.cardId, cards(language: language).contains(where: { $0["id"]?.stringValue == id }) {
      return id
    }

    // Apply the last used tags, like `onAdd`
    var cardTags = associated.tags
    let deckTags = Dictionary(tags(language: language).map { ($0.id, $0.json) }, uniquingKeysWith: { a, _ in a })
    for tagId in lastUsedTagIds() where !cardTags.contains(where: { $0["id"]?.stringValue == tagId }) {
      if let tag = deckTags[tagId] {
        cardTags.append(tag)
      }
    }

    guard case .object(var data) = associated.card else { return "" }
    data["tags"] = .array(cardTags)
    for (key, value) in Cards.createSrsItem() {
      data[key] = value
    }

    let cardItem = Cards.makeItem(data: .object(data))
    transform(language: language, DeckTransformations.addCard(cardItem))
    selectLanguage(language)

    return cardItem["id"]?.stringValue ?? ""
  }

  /// `onRemove` + `DecksStore.removeCard`
  func remove(cardId: String, language: String) {
    transform(language: language, DeckTransformations.removeCard(id: cardId))
    selectLanguage(language)
  }

  /// `onTagsChange` + `DecksStore.updateCard`
  func setTags(cardId: String, language: String, tags: [Tag]) {
    transform(language: language, DeckTransformations.updateCard(id: cardId, data: .object(["tags": .array(tags.map(\.json))])))
    storage.setJSON(.array(tags.map { .string($0.id) }), forKey: StorageKeys.lastUsedTagIds)
  }

  /// `DecksStore.addTag`
  func addTag(title: String, language: String) -> Tag {
    let tagItem = Cards.makeItem(data: .object(["title": .string(title)]))
    transform(language: language, .object(["type": "addTag", "tag": tagItem]))
    return Tag(json: tagItem)
  }

  /// `saveSelectedLanguageToStorage`, as done by `selectLanguage` after an add
  private func selectLanguage(_ language: String) {
    storage.set(language, forKey: StorageKeys.selectedLanguage)
  }

  private func lastUsedTagIds() -> [String] {
    (storage.json(forKey: StorageKeys.lastUsedTagIds)?.arrayValue ?? []).compactMap { $0.stringValue }
  }

  // MARK: Synchronisation

  /// `sync` from packages/decks/src/DecksStore.ts, except that the merged
  /// deck it saves doesn't replace the local one: the app picks up the server
  /// deck after its own next sync or refresh.
  func sync() async {
    guard case .loggedIn = authStatus else { return }
    guard !isSyncing else { return }
    isSyncing = true
    defer { isSyncing = false }

    for language in loadDecks().keys.sorted() {
      let snapshot = loadTransformations()[language] ?? []
      if snapshot.isEmpty {
        continue
      }

      // The extras live in a file of their own: each file is loaded and saved
      // only when the transformations change it. The queue is shared with the
      // app, so it can hold extra edits even though the extension makes none.
      // A failure leaves the whole batch queued; replaying a saved part is
      // harmless.
      var savedDeck: JSONValue?
      if snapshot.contains(where: DeckTransformations.affectsDeck) {
        guard let remoteDeck = try? await api.loadLanguageDeck(language) else {
          continue
        }

        let deck = LanguageExtras.split(DeckTransformations.apply(remoteDeck, snapshot)).deck

        guard (try? await api.saveLanguageDeck(deck)) != nil else {
          continue
        }
        savedDeck = deck
      }

      if snapshot.contains(where: DeckTransformations.affectsExtras) {
        guard let remoteExtras = try? await api.loadLanguageExtras(language) else {
          continue
        }

        var extras = DeckTransformations.applyExtras(remoteExtras, snapshot)
        // A removal also drops the extras of cards that are gone otherwise,
        // e.g. removed by clients that don't know about extras.
        if let savedDeck, snapshot.contains(where: { $0["type"]?.stringValue == "removeCard" }) {
          extras = LanguageExtras.prune(extras, deck: savedDeck)
        }

        // E.g. a removed card that had no extra: nothing to save
        if extras != remoteExtras {
          guard (try? await api.saveLanguageExtras(language, extras)) != nil else {
            continue
          }
        }
      }

      // Transformations might've been added while saving the deck, by the
      // extension or by the app. Drop only the synced ones.
      var latest = loadTransformations()
      latest[language] = Self.removingSynced(snapshot, from: latest[language] ?? [])
      saveTransformations(latest)
    }
  }

  /// Removes the synced transformations from the front of the queue
  static func removingSynced(_ synced: [JSONValue], from queue: [JSONValue]) -> [JSONValue] {
    var prefixLength = 0
    while prefixLength < synced.count, prefixLength < queue.count, queue[prefixLength] == synced[prefixLength] {
      prefixLength += 1
    }
    return Array(queue.dropFirst(prefixLength))
  }

  /// Brings the local deck of `language` up to date, like `refreshLanguages`
  /// does for every language: pending changes are synced first, and the remote
  /// deck replaces the local one only when nothing is left in the queue.
  func refresh(language: String) async {
    guard case .loggedIn = authStatus, !language.isEmpty else { return }

    await sync()

    guard (loadTransformations()[language] ?? []).isEmpty else { return }

    async let deckResult = try? api.loadLanguageDeck(language)
    async let extrasResult = try? api.loadLanguageExtras(language)
    guard let serverDeck = await deckResult else { return }
    let serverExtras = await extrasResult

    // Something may have been queued while loading
    guard (loadTransformations()[language] ?? []).isEmpty else { return }

    var decks = loadDecks()
    guard decks[language] != nil || !(serverDeck["cards"]?.arrayValue ?? []).isEmpty else {
      // Don't create an empty deck just because the user looked something up
      return
    }

    var container = container(language: language, in: decks)
    // When the extras couldn't be loaded, the local ones are kept
    let extras = serverExtras ?? LanguageExtras.split(container["deck"] ?? .null).extras
    container["status"] = "loaded"
    container["deck"] = LanguageExtras.merge(serverDeck, extras)
    decks[language] = container
    saveDecks(decks)
  }
}
