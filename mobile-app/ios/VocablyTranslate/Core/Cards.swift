import Foundation

enum Cards {
  /// `makeCards` from mobile-app/src/LookUpScreen/makeCards.ts
  static func makeCards(items: [AnalysisItem], sourceLanguage: String) -> [JSONValue] {
    items.map { item in
      var card: [String: JSONValue] = [
        "language": .string(sourceLanguage),
        "source": .string(item.source),
        "ipa": .string(item.ipa ?? ""),
        "definition": .string(TextHelpers.join(item.definitions)),
        "example": .string(TextHelpers.join(item.examples ?? [])),
        "translation": .string(item.translation),
        "partOfSpeech": .string(item.partOfSpeech ?? ""),
        "tags": .array([]),
      ]
      // pick(item, ['g', 'tense', 'presentTenses', 'pastTenses', 'number', 'pluralForm', 'frequency'])
      if let g = item.g { card["g"] = .string(g) }
      if let tense = item.tense { card["tense"] = .string(tense) }
      if let presentTenses = item.presentTenses { card["presentTenses"] = .string(presentTenses) }
      if let pastTenses = item.pastTenses { card["pastTenses"] = .string(pastTenses) }
      if let number = item.number { card["number"] = .string(number) }
      if let pluralForm = item.pluralForm { card["pluralForm"] = .string(pluralForm) }
      if let frequency = item.frequency { card["frequency"] = .number(frequency) }
      // Mirrors analysisItemToCard from packages/model-operations
      if let synonyms = item.synonyms, !synonyms.isEmpty {
        card["extra"] = .object(["synonyms": .array(synonyms.map { .string($0) })])
      }
      return .object(card)
    }
  }

  /// `equalCards` from packages/model-operations/src/compareCards.ts
  static func equal(_ a: JSONValue, _ b: JSONValue) -> Bool {
    (a["source"]?.stringValue ?? "").lowercased() == (b["source"]?.stringValue ?? "").lowercased()
      && a["partOfSpeech"]?.stringValue == b["partOfSpeech"]?.stringValue
  }

  /// `associateCards` from mobile-app/src/LookUpScreen/associateCards.ts
  static func associate(_ cards: [JSONValue], existing: [JSONValue]) -> [AssociatedCard] {
    cards.map { card in
      let existingCard = existing.first { equal(card, $0["data"] ?? .null) }
      var associated = card
      associated["tags"] = existingCard?["data"]?["tags"] ?? .array([])
      return AssociatedCard(cardId: existingCard?["id"]?.stringValue, card: associated)
    }
  }

  /// `createSrsItem` from packages/srs/src/item.ts
  static func createSrsItem() -> [String: JSONValue] {
    [
      "interval": 0,
      "repetition": 0,
      "eFactor": 2.5,
      "dueDate": .number(Double(buildDueDate(0))),
    ]
  }

  /// `buildDueDate` from packages/srs/src/dueDate.ts
  static func buildDueDate(_ interval: Int) -> Int64 {
    var calendar = Calendar(identifier: .gregorian)
    calendar.timeZone = TimeZone(identifier: "UTC")!
    let today = calendar.startOfDay(for: AppClock.now())
    let due = calendar.date(byAdding: .day, value: interval, to: today)!
    return Int64(due.timeIntervalSince1970 * 1000)
  }

  /// `makeCreate` from packages/crud: `{ id: nanoid(5), created: +new Date(), data }`
  static func makeItem(data: JSONValue) -> JSONValue {
    .object([
      "id": .string(NanoId.generate(size: 5)),
      "created": .number(Double(AppClock.nowMs())),
      "data": data,
    ])
  }

  /// `getAddedToday` from packages/model-operations/src/getAddedToday.ts:
  /// cards created since 00:01 local time.
  static func addedToday(_ cards: [JSONValue], now: Date = AppClock.now()) -> Int {
    let startOfDay = (Calendar.current.startOfDay(for: now).timeIntervalSince1970 + 60) * 1000
    return cards.filter { ($0["created"]?.numberValue ?? 0) >= startOfDay }.count
  }
}

enum NanoId {
  // The url-safe alphabet nanoid uses
  private static let alphabet = Array("useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict")

  static func generate(size: Int) -> String {
    var generator = SystemRandomNumberGenerator()
    return String((0..<size).map { _ in alphabet[Int(generator.next() % 64)] })
  }
}

/// String helpers from packages/sulna
enum TextHelpers {
  /// `join` from packages/sulna/src/stringArray.ts
  static func join(_ lines: [String]) -> String {
    if lines.isEmpty { return "" }
    if lines.count == 1 { return lines[0] }
    return lines.map { "* \($0)" }.joined(separator: "\n")
  }

  /// `explode` from packages/sulna/src/stringArray.ts
  static func explode(_ lines: String) -> [String] {
    lines
      .components(separatedBy: "\n")
      .map { line in
        line
          .replacingOccurrences(of: "^\\* *", with: "", options: .regularExpression)
          .replacingOccurrences(of: " +$", with: "", options: .regularExpression)
      }
      .filter { !$0.isEmpty }
  }

  /// `sanitizeTranscript` from packages/sulna/src/sanitizeTranscript.ts
  static func sanitizeTranscript(_ transcript: String) -> String {
    transcript.replacingOccurrences(of: "[/\\[\\]]", with: "", options: .regularExpression)
  }

  /// `isGoodPlural` from packages/sulna/src/isGoodPlural.ts
  static func isGoodPlural(_ plural: String?) -> Bool {
    guard let plural, !plural.isEmpty else { return false }
    return plural != "n/a"
  }
}
