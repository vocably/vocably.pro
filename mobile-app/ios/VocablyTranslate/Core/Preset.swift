import Foundation

/// `Preset` from mobile-app/src/TranslationPreset/TranslationPresetContainer.tsx.
/// The extension always looks up in the direct direction, so there is no
/// `isReverse` here.
struct Preset: Equatable {
  var sourceLanguage: String
  var translationLanguage: String
}

/// Swift port of the language selection in
/// mobile-app/src/TranslationPreset/TranslationPresetContainer.tsx,
/// useTranslationPresetSelectedLanguage.ts, useLanguagePairs.ts and
/// languagePairs.ts.
final class PresetStore {
  private let storage: KeyValueStorage
  private let storageId: String?

  init(storage: KeyValueStorage, storageId: String?) {
    self.storage = storage
    self.storageId = storageId
  }

  /// `LanguagePairs`: `{ [sourceLanguage]: { translationLanguage, availableLanguages } }`
  var languagePairs: [String: JSONValue] {
    storage.json(forKey: StorageKeys.languagePairs)?.objectValue ?? [:]
  }

  /// The learning languages the user has decks for, `Object.keys(decks)`
  var deckLanguages: [String] {
    guard let storageId else { return [] }
    return (storage.json(forKey: StorageKeys.languageDecks(storageId))?.objectValue ?? [:])
      .keys.sorted()
  }

  /// `useTranslationPresetSelectedLanguage`: the stored preset language,
  /// falling back to the dashboard language.
  var selectedLanguage: String {
    storage.string(forKey: StorageKeys.presetSelectedLanguage)
      ?? storage.string(forKey: StorageKeys.selectedLanguage)
      ?? ""
  }

  var defaultTranslationLanguage: String? {
    guard let storageId else { return nil }
    return storage.json(forKey: StorageKeys.userMetadata(storageId))?["defaultTranslationLanguage"]?.stringValue
  }

  /// The initial preset, as computed by the effect in `TranslationPresetContainer`.
  func initialPreset() -> Preset {
    let sourceLanguage = selectedLanguage
    return Preset(
      sourceLanguage: sourceLanguage,
      translationLanguage: possibleTranslationLanguage(for: sourceLanguage)
    )
  }

  /// `getPossibleTranslationLanguage` from TranslationPresetContainer.tsx
  func possibleTranslationLanguage(for sourceLanguage: String) -> String {
    if !Languages.isGoogleLanguage(sourceLanguage) {
      return defaultTranslationLanguage ?? ""
    }

    let pairs = languagePairs

    if let translationLanguage = pairs[sourceLanguage]?["translationLanguage"]?.stringValue {
      return translationLanguage
    }

    if let defaultTranslationLanguage {
      return defaultTranslationLanguage
    }

    // lodash `first(Object.keys(languagePairs))`: JSON keys keep their order
    // in JS, which a Swift dictionary doesn't, so read the raw string order.
    guard let firstKey = orderedLanguagePairKeys().first else { return "" }
    return pairs[firstKey]?["translationLanguage"]?.stringValue ?? ""
  }

  /// The most recently used translation languages for a source language
  func availableTranslationLanguages(for sourceLanguage: String) -> [String] {
    (languagePairs[sourceLanguage]?["availableLanguages"]?.arrayValue ?? [])
      .compactMap { $0.stringValue }
  }

  /// `setPreset` from TranslationPresetContainer.tsx
  func save(_ newPreset: Preset, previous: Preset?) {
    if previous == nil || newPreset.sourceLanguage != previous?.sourceLanguage {
      storage.set(newPreset.sourceLanguage, forKey: StorageKeys.presetSelectedLanguage)
    }

    let currentPairs = languagePairs
    let updatedPairs = Self.updateLanguagePairs(currentPairs, preset: newPreset)
    if updatedPairs != currentPairs {
      storage.setJSON(.object(updatedPairs), forKey: StorageKeys.languagePairs)
    }
  }

  /// `updateLanguagePairs` from mobile-app/src/TranslationPreset/languagePairs.ts
  static func updateLanguagePairs(_ currentPairs: [String: JSONValue], preset: Preset) -> [String: JSONValue] {
    guard Languages.isGoogleLanguage(preset.sourceLanguage),
          Languages.isGoogleLanguage(preset.translationLanguage)
    else {
      return currentPairs
    }

    let current = currentPairs[preset.sourceLanguage]

    if current?["translationLanguage"]?.stringValue == preset.translationLanguage {
      return currentPairs
    }

    let availableLanguages: [JSONValue]
    if let current {
      let others = (current["availableLanguages"]?.arrayValue ?? [])
        .filter { $0.stringValue != preset.translationLanguage }
      availableLanguages = Array(([.string(preset.translationLanguage)] + others).prefix(3))
    } else {
      availableLanguages = [.string(preset.translationLanguage)]
    }

    var result = currentPairs
    result[preset.sourceLanguage] = .object([
      "translationLanguage": .string(preset.translationLanguage),
      "availableLanguages": .array(availableLanguages),
    ])
    return result
  }

  private func orderedLanguagePairKeys() -> [String] {
    guard let raw = storage.string(forKey: StorageKeys.languagePairs) else { return [] }
    let pairs = languagePairs
    // Keys of the top-level object in the order they appear in the string
    return pairs.keys
      .compactMap { key -> (String, String.Index)? in
        guard let range = raw.range(of: "\"\(key)\":") else { return nil }
        return (key, range.lowerBound)
      }
      .sorted { $0.1 < $1.1 }
      .map(\.0)
  }
}
