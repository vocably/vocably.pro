import Foundation

/// String key/value storage shared with the React Native app
/// (`asyncAppStorage` / `mmkvStorage` in mobile-app/src).
protocol KeyValueStorage: AnyObject {
  func string(forKey key: String) -> String?
  func set(_ value: String, forKey key: String)
  func remove(forKey key: String)
  /// Booleans are stored natively, e.g. `mmkvStorage.set(key, true)`
  func bool(forKey key: String) -> Bool?
  func set(_ value: Bool, forKey key: String)
}

extension KeyValueStorage {
  func json(forKey key: String) -> JSONValue? {
    string(forKey: key).flatMap(JSONValue.parse)
  }

  func setJSON(_ value: JSONValue, forKey key: String) {
    set(value.serialized(), forKey: key)
  }
}

/// Storage keys used by the React Native app. Keep in sync with mobile-app/src.
enum StorageKeys {
  /// src/auth/authStatusStorage.ts
  static let authStatus = "vocablyAuthStatus"
  /// src/auth/AuthStorage.ts (Amplify token map)
  static let auth = "auth"
  /// src/languages/LanguagesContainer.tsx
  static let selectedLanguage = "languagesContainerSelectedLanguage"
  /// src/TranslationPreset/useTranslationPresetSelectedLanguage.ts
  static let presetSelectedLanguage = "translationPresetSelectedLanguage"
  /// src/TranslationPreset/useLanguagePairs.ts
  static let languagePairs = "languagePairs"
  /// src/useLastUsedTagIds.ts
  static let lastUsedTagIds = "last-used-tag-ids"
  /// src/LookUpScreen/SentenceExplanation.tsx
  static let explanationCollapsed = "lookUpExplanationCollapsed"
  /// src/i18n/storage.ts
  static let appLocaleOverride = "appLocaleOverride"
  /// src/PersistCardsLimit.tsx
  static let cardsLimit = "cardsLimit"

  /// src/languages/LanguagesContainer.tsx
  static func languageDecks(_ storageId: String) -> String { "\(storageId).languageDecks" }
  /// src/languages/useLanguageTransformations.ts
  static func transformations(_ storageId: String) -> String { "\(storageId).languageTransformations" }
  /// src/UserMetadataContainer.tsx
  static func userMetadata(_ storageId: String) -> String { "\(storageId).userMetadata" }
}

/// In-memory storage for tests and previews
final class InMemoryStorage: KeyValueStorage {
  var values: [String: String]

  init(_ values: [String: String] = [:]) {
    self.values = values
  }

  func string(forKey key: String) -> String? { values[key] }
  func set(_ value: String, forKey key: String) { values[key] = value }
  func remove(forKey key: String) { values.removeValue(forKey: key) }
  func bool(forKey key: String) -> Bool? { values[key].map { $0 == "true" } }
  func set(_ value: Bool, forKey key: String) { values[key] = value ? "true" : "false" }
}
