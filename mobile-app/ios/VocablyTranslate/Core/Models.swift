import Foundation

// Mirrors of the `@vocably/model` types the extension reads from the API.
// Anything the extension writes back to shared storage stays `JSONValue`
// (see DeckTransformations.swift) so no field gets lost.

/// `AnalysisItem` from packages/model/src/analysis.ts
struct AnalysisItem: Codable, Equatable, Identifiable {
  var source: String
  var ipa: String?
  var definitions: [String]
  var examples: [String]?
  var translation: String
  var partOfSpeech: String?
  var g: String?
  var number: String?
  var tense: String?
  var pastTenses: String?
  var presentTenses: String?
  var pluralForm: String?
  var frequency: Double?
  var synonyms: [String]?

  var id: String { "\(source)|\(partOfSpeech ?? "")" }
}

/// `Analysis` from packages/model/src/analysis.ts. Only the fields the
/// extension uses are decoded.
struct Analysis: Codable, Equatable {
  var source: String?
  var target: String?
  var sourceLanguage: String
  var targetLanguage: String
  var items: [AnalysisItem]
  var detectedInputType: String?
}

/// `DirectAnalyzePayload` from packages/model/src/analysis.ts
struct AnalyzePayload: Codable, Equatable {
  var source: String
  var sourceLanguage: String
  var targetLanguage: String
}

/// `ExplainPayload` from packages/model/src/explain.ts
struct ExplainPayload: Codable, Equatable {
  var sourceLanguage: String
  var targetLanguage: String
  var source: String
}

/// `UnitOfSpeech` from packages/model/src/units-of-speech-generation.ts
struct UnitOfSpeech: Codable, Equatable, Hashable {
  var headword: String
  var partOfSpeech: String
}

/// `Explanation` from packages/model/src/explain.ts
struct Explanation: Codable, Equatable {
  var explanation: String?
  var unitsOfSpeech: [UnitOfSpeech]?
}

/// `BatchUnitOfSpeechAnalyzePayload`
/// `TTSPayload` from packages/model/src/tts.ts
struct TTSPayload: Codable, Equatable {
  var text: String
  var language: String
}

/// `TTSResponse` from packages/model/src/tts.ts
struct TTSResponse: Codable, Equatable {
  /// Base64-encoded MP3
  var audioContent: String
}

struct BatchUnitOfSpeechAnalyzePayload: Codable, Equatable {
  var sourceLanguage: String
  var targetLanguage: String
  var unitsOfSpeech: [UnitOfSpeech]
}

/// `BatchUnitOfSpeechAnalysis`
struct BatchUnitOfSpeechAnalysis: Codable, Equatable {
  struct Failed: Codable, Equatable {
    var unitOfSpeech: UnitOfSpeech
    var errorCode: String?
  }

  var items: [AnalysisItem]
  var failed: [Failed]
}

/// `AuthStatus` from mobile-app/src/auth/authStatusStorage.ts
enum AuthStatus: Equatable {
  case undefined
  case notLoggedIn
  case anonymous(id: String)
  case loggedIn(sub: String)

  init(json: JSONValue?) {
    switch json?["status"]?.stringValue {
    case "anonymous-logged-in":
      self = .anonymous(id: json?["id"]?.stringValue ?? "")
    case "logged-in":
      if let sub = json?["sub"]?.stringValue, !sub.isEmpty {
        self = .loggedIn(sub: sub)
      } else {
        self = .notLoggedIn
      }
    case "not-logged-in":
      self = .notLoggedIn
    default:
      self = .undefined
    }
  }

  /// `getStorageId()` from mobile-app/src/getStorageId.ts
  var storageId: String? {
    switch self {
    case .anonymous: return "anonymous"
    case .loggedIn(let sub): return sub
    default: return nil
    }
  }

  var isAnonymous: Bool {
    if case .anonymous = self { return true }
    return false
  }
}

/// A card produced from an analysis item, plus the id of the deck card it
/// matches. `AssociatedCard` in mobile-app/src/LookUpScreen/associateCards.ts
struct AssociatedCard: Identifiable, Equatable {
  /// Id of the existing deck card, `nil` when the card isn't saved
  var cardId: String?
  /// `Card` as JSON (without the SRS fields)
  var card: JSONValue

  var id: String { "\(source)|\(partOfSpeech)" }

  var source: String { card["source"]?.stringValue ?? "" }
  var partOfSpeech: String { card["partOfSpeech"]?.stringValue ?? "" }
  var language: String { card["language"]?.stringValue ?? "" }
  var tags: [JSONValue] { card["tags"]?.arrayValue ?? [] }
}

/// `TagItem` from packages/model/src/language-deck.ts, read-only view
struct Tag: Identifiable, Equatable, Hashable {
  var json: JSONValue

  var id: String { json["id"]?.stringValue ?? "" }
  var title: String { json["data"]?["title"]?.stringValue ?? "" }
}
