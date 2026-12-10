import Foundation
import Observation
import os

enum Log {
  /// Shows in Console.app with the subsystem `pro.vocably.app.translate`
  static let api = Logger(subsystem: "pro.vocably.app.translate", category: "api")
}

/// `CardsLimit` from packages/model, as the app stores it in MMKV
/// (mobile-app/src/PersistCardsLimit.tsx)
enum CardsLimit: Equatable {
  case unlimited
  case limited(maxCards: Int, cardsPerDay: Int)

  init(json: JSONValue?) {
    if let maxCards = json?["maxCards"]?.numberValue, let cardsPerDay = json?["cardsPerDay"]?.numberValue {
      self = .limited(maxCards: Int(maxCards), cardsPerDay: Int(cardsPerDay))
    } else {
      // Unknown until the app has run once after the update: don't block anyone
      self = .unlimited
    }
  }

  /// `canAdd` from mobile-app/src/LookUpScreen/AnalyzeResultItem.tsx
  func canAdd(to cards: [JSONValue]) -> Bool {
    switch self {
    case .unlimited:
      return true
    case .limited(let maxCards, let cardsPerDay):
      return maxCards > cards.count || Cards.addedToday(cards) < cardsPerDay
    }
  }
}

/// State and behaviour of the look up screen, the Swift counterpart of
/// mobile-app/src/LookUpScreen.tsx (shared look up mode) and
/// GenerateCards/UnitsOfSpeechAnalyze.tsx.
@MainActor
@Observable
final class LookUpModel {
  enum AnalysisState: Equatable {
    case idle
    case analyzing
    case loaded(Analysis)
    /// With a technical description of the error, see `APIError.diagnostic`
    case failed(String)
  }

  enum ExplainState: Equatable {
    case empty
    case loading
    case loaded(explanation: String, unitsOfSpeech: [UnitOfSpeech])
  }

  /// The text selected in the host app
  let text: String
  private(set) var preset: Preset
  private(set) var analysis: AnalysisState = .idle
  private(set) var explain: ExplainState = .empty
  /// Cards analysed from the units of speech of a sentence
  private(set) var unitItems: [AnalysisItem] = []
  /// Units of speech still being analysed
  private(set) var pendingUnits: [UnitOfSpeech] = []
  /// Cards of the deck of the current source language
  private(set) var deckCards: [JSONValue] = []
  private(set) var deckTags: [Tag] = []
  /// Card ids (`AssociatedCard.id`) showing the "cards limit" banner
  private(set) var limitReached: Set<String> = []
  let cardsLimit: CardsLimit
  /// The storage shared with the app, for view settings like the collapsed explanation
  @ObservationIgnored let storage: KeyValueStorage
  /// Pronunciation of the card sources
  @ObservationIgnored let soundPlayer: SoundPlayer

  @ObservationIgnored private let api: VocablyAPI
  @ObservationIgnored private let deckStore: DeckStore
  @ObservationIgnored private let presetStore: PresetStore
  @ObservationIgnored private var lookUpTask: Task<Void, Never>?

  init(
    text: String,
    storage: KeyValueStorage,
    api: VocablyAPI,
    deckStore: DeckStore,
    presetStore: PresetStore,
    cardsLimit: CardsLimit
  ) {
    self.text = text
    self.storage = storage
    self.api = api
    self.deckStore = deckStore
    self.presetStore = presetStore
    self.cardsLimit = cardsLimit
    soundPlayer = SoundPlayer(api: api)
    preset = presetStore.initialPreset()
    reloadDeck()
  }

  var hasLanguages: Bool {
    !preset.sourceLanguage.isEmpty && !preset.translationLanguage.isEmpty
  }

  var deckLanguages: [String] { presetStore.deckLanguages }

  func availableTranslationLanguages() -> [String] {
    presetStore.availableTranslationLanguages(for: preset.sourceLanguage)
  }

  // MARK: Look up

  /// Syncs pending changes and refreshes the deck, then looks the text up
  func start() async {
    lookUp()
    await deckStore.refresh(language: preset.sourceLanguage)
    reloadDeck()
  }

  func lookUp() {
    lookUpTask?.cancel()
    explain = .empty
    unitItems = []
    pendingUnits = []
    limitReached = []

    let source = text.trimmingCharacters(in: .whitespacesAndNewlines)
    guard !source.isEmpty, hasLanguages else {
      analysis = .idle
      return
    }

    analysis = .analyzing
    let payload = AnalyzePayload(
      source: source,
      sourceLanguage: preset.sourceLanguage,
      targetLanguage: preset.translationLanguage
    )

    lookUpTask = Task { [api] in
      let result: Analysis
      do {
        result = try await api.analyze(payload)
      } catch {
        if !Task.isCancelled {
          let diagnostic = (error as? APIError)?.diagnostic ?? String(describing: error)
          Log.api.error("Analyze failed: \(diagnostic, privacy: .public)")
          self.analysis = .failed(diagnostic)
        }
        return
      }
      guard !Task.isCancelled else { return }
      self.analysis = .loaded(result)

      await self.explain(result)
    }
  }

  /// The explain part of `lookUp` in LookUpScreen.tsx
  private func explain(_ analysis: Analysis) async {
    // `createExplainPayload` from packages/model-operations
    guard ["sentence", "phrase"].contains(analysis.detectedInputType ?? ""),
          let source = analysis.source
    else {
      return
    }

    explain = .loading
    let explanation: Explanation
    do {
      explanation = try await api.explain(ExplainPayload(
        sourceLanguage: analysis.sourceLanguage,
        targetLanguage: analysis.targetLanguage,
        source: source
      ))
    } catch {
      if !Task.isCancelled {
        explain = .empty
      }
      return
    }
    guard !Task.isCancelled else { return }

    let text = (explanation.explanation ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
    let unitsOfSpeech = explanation.unitsOfSpeech ?? []
    guard !text.isEmpty || !unitsOfSpeech.isEmpty else {
      explain = .empty
      return
    }

    explain = .loaded(explanation: text, unitsOfSpeech: unitsOfSpeech)
    await analyzeUnitsOfSpeech(unitsOfSpeech, sourceLanguage: analysis.sourceLanguage, targetLanguage: analysis.targetLanguage)
  }

  /// `processChunks` from GenerateCards/UnitsOfSpeechAnalyze.tsx: chunks of 5,
  /// a failed chunk is retried in chunks of 3.
  private func analyzeUnitsOfSpeech(_ units: [UnitOfSpeech], sourceLanguage: String, targetLanguage: String) async {
    pendingUnits = units

    func process(_ chunk: [UnitOfSpeech]) async -> Bool {
      do {
        let result = try await api.analyzeUnitsOfSpeech(BatchUnitOfSpeechAnalyzePayload(
          sourceLanguage: sourceLanguage,
          targetLanguage: targetLanguage,
          unitsOfSpeech: chunk
        ))
        guard !Task.isCancelled else { return true }
        pendingUnits.removeAll { chunk.contains($0) }
        unitItems += result.items
        return true
      } catch {
        return false
      }
    }

    for chunk in units.chunked(into: 5) {
      guard !Task.isCancelled else { return }
      if await process(chunk) {
        continue
      }
      for smallChunk in chunk.chunked(into: 3) {
        guard !Task.isCancelled else { return }
        _ = await process(smallChunk)
        pendingUnits.removeAll { smallChunk.contains($0) }
      }
    }
  }

  // MARK: Preset

  func setSourceLanguage(_ language: String) {
    // `setSourceLanguage` from mobile-app/src/SourceLanguageButton.tsx
    let pairs = presetStore.languagePairs
    let translationLanguage = pairs[language]?["translationLanguage"]?.stringValue ?? preset.translationLanguage
    setPreset(Preset(sourceLanguage: language, translationLanguage: translationLanguage))
  }

  func setTranslationLanguage(_ language: String) {
    setPreset(Preset(sourceLanguage: preset.sourceLanguage, translationLanguage: language))
  }

  private func setPreset(_ newPreset: Preset) {
    guard newPreset != preset else { return }
    let sourceChanged = newPreset.sourceLanguage != preset.sourceLanguage
    presetStore.save(newPreset, previous: preset)
    preset = newPreset
    reloadDeck()
    lookUp()

    if sourceChanged {
      Task {
        await deckStore.refresh(language: newPreset.sourceLanguage)
        reloadDeck()
      }
    }
  }

  // MARK: Cards

  func associatedCards(_ items: [AnalysisItem], sourceLanguage: String) -> [AssociatedCard] {
    Cards.associate(Cards.makeCards(items: items, sourceLanguage: sourceLanguage), existing: cards(for: sourceLanguage))
  }

  private func cards(for language: String) -> [JSONValue] {
    language == preset.sourceLanguage ? deckCards : deckStore.cards(language: language)
  }

  func reloadDeck() {
    deckCards = deckStore.cards(language: preset.sourceLanguage)
    deckTags = deckStore.tags(language: preset.sourceLanguage)
  }

  /// `toggleCard` from AnalyzeResultItem.tsx
  func toggle(_ card: AssociatedCard) {
    if let cardId = card.cardId {
      deckStore.remove(cardId: cardId, language: card.language)
      limitReached.remove(card.id)
    } else if cardsLimit.canAdd(to: cards(for: card.language)) {
      deckStore.add(card)
    } else {
      limitReached.insert(card.id)
    }
    reloadDeck()
  }

  func setTags(_ tags: [Tag], for card: AssociatedCard) {
    guard let cardId = card.cardId else { return }
    if card.tags.isEmpty && tags.isEmpty {
      return
    }
    deckStore.setTags(cardId: cardId, language: card.language, tags: tags)
    reloadDeck()
  }

  func addTag(title: String, to card: AssociatedCard) {
    let title = title.trimmingCharacters(in: .whitespacesAndNewlines)
    guard !title.isEmpty, card.cardId != nil else { return }
    let tag = deckStore.addTag(title: title, language: card.language)
    setTags(card.tags.map(Tag.init(json:)) + [tag], for: card)
  }
}

extension Array {
  /// lodash `chunk`
  func chunked(into size: Int) -> [[Element]] {
    stride(from: 0, to: count, by: size).map { Array(self[$0..<Swift.min($0 + size, count)]) }
  }
}
