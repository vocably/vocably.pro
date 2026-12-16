import Foundation

/// Swift port of packages/decks/src/transformations.ts.
///
/// A deck is `LanguageDeck` as JSON: `{language, cards: CardItem[], tags: TagItem[], settings?}`.
/// A transformation is `LanguageDeckTransformation` as JSON, discriminated by `type`.
enum DeckTransformations {
  static func addCard(_ card: JSONValue) -> JSONValue {
    .object(["type": "addCard", "card": card])
  }

  static func updateCard(id: String, data: JSONValue) -> JSONValue {
    .object(["type": "updateCard", "id": .string(id), "data": data])
  }

  static func removeCard(id: String) -> JSONValue {
    .object(["type": "removeCard", "id": .string(id)])
  }

  static func apply(_ deck: JSONValue, _ transformation: JSONValue) -> JSONValue {
    guard case .object(var deckObject) = deck else { return deck }
    var cards = deckObject["cards"]?.arrayValue ?? []
    var tags = deckObject["tags"]?.arrayValue ?? []
    let now = JSONValue.number(Double(AppClock.nowMs()))

    switch transformation["type"]?.stringValue {
    case "addCard":
      if let card = transformation["card"],
         !cards.contains(where: { $0["id"] == card["id"] })
      {
        cards.append(card)
      }

    case "updateCard":
      // makeUpdate from packages/crud
      if let id = transformation["id"],
         let index = cards.firstIndex(where: { $0["id"] == id })
      {
        cards[index] = merging(cards[index], data: transformation["data"], updated: now)
      }

    case "removeCard":
      if let id = transformation["id"],
         let index = cards.firstIndex(where: { $0["id"] == id })
      {
        cards.remove(at: index)
      }

    case "addTag":
      if let tag = transformation["tag"] {
        tags.append(tag)
      }

    case "updateTag":
      guard let id = transformation["id"],
            let index = tags.firstIndex(where: { $0["id"] == id })
      else {
        return deck
      }
      let updatedTag = merging(tags[index], data: transformation["data"], updated: now)
      tags[index] = updatedTag
      cards = cards.map { card in
        mapCardTags(card) { $0.map { $0["id"] == id ? updatedTag : $0 } }
      }

    case "removeTag":
      guard let id = transformation["id"] else { break }
      if let index = tags.firstIndex(where: { $0["id"] == id }) {
        tags.remove(at: index)
      }
      cards = cards.map { card in
        mapCardTags(card) { $0.filter { $0["id"] != id } }
      }

    case "updateSettings":
      deckObject["settings"] = transformation["data"]

    default:
      break
    }

    deckObject["cards"] = .array(cards)
    deckObject["tags"] = .array(tags)
    return .object(deckObject)
  }

  static func apply(_ deck: JSONValue, _ transformations: [JSONValue]) -> JSONValue {
    transformations.reduce(deck, apply)
  }

  // MARK: Card extras

  // Card extras are stored apart from the deck (see `LanguageExtras`). The
  // transformations carry them inside the card data; these tell the sync
  // which of the two files a transformation changes.

  /// `affectsExtras`
  static func affectsExtras(_ transformation: JSONValue) -> Bool {
    switch transformation["type"]?.stringValue {
    case "addCard":
      return !LanguageExtras.isEmptyExtra(transformation["card"]?["data"]?["extra"])
    case "updateCard":
      return transformation["data"]?["extra"] != nil
    case "removeCard":
      return true
    default:
      return false
    }
  }

  /// `affectsDeck`: an update of nothing but the extra leaves the deck file alone
  static func affectsDeck(_ transformation: JSONValue) -> Bool {
    guard transformation["type"]?.stringValue == "updateCard" else { return true }
    let keys = transformation["data"]?.objectValue.map { Array($0.keys) } ?? []
    return !keys.allSatisfy { $0 == "extra" }
  }

  /// `applyExtrasTransformation`
  static func applyExtras(_ extras: JSONValue, _ transformation: JSONValue) -> JSONValue {
    switch transformation["type"]?.stringValue {
    case "addCard":
      guard let card = transformation["card"],
            let id = card["id"]?.stringValue,
            !LanguageExtras.isEmptyExtra(card["data"]?["extra"])
      else { return extras }
      return LanguageExtras.setCardExtra(extras, id: id, extra: card["data"]?["extra"])

    case "updateCard":
      guard let id = transformation["id"]?.stringValue,
            let extra = transformation["data"]?["extra"]
      else { return extras }
      return LanguageExtras.setCardExtra(extras, id: id, extra: extra)

    case "removeCard":
      guard let id = transformation["id"]?.stringValue else { return extras }
      return LanguageExtras.setCardExtra(extras, id: id, extra: nil)

    default:
      return extras
    }
  }

  static func applyExtras(_ extras: JSONValue, _ transformations: [JSONValue]) -> JSONValue {
    transformations.reduce(extras, applyExtras)
  }

  /// `{ ...item, updated: now, data: { ...item.data, ...data } }`
  private static func merging(_ item: JSONValue, data: JSONValue?, updated: JSONValue) -> JSONValue {
    var result = item
    var itemData = item["data"]?.objectValue ?? [:]
    for (key, value) in data?.objectValue ?? [:] {
      itemData[key] = value
    }
    result["data"] = .object(itemData)
    result["updated"] = updated
    return result
  }

  private static func mapCardTags(_ card: JSONValue, _ transform: ([JSONValue]) -> [JSONValue]) -> JSONValue {
    guard let tags = card["data"]?["tags"]?.arrayValue else { return card }
    var result = card
    var data = card["data"]!
    data["tags"] = .array(transform(tags))
    result["data"] = data
    return result
  }
}

/// Swift port of `serializeDeck` / `deserializeDeck` from
/// packages/model-operations/src/deckSerializer.ts
enum DeckSerializer {
  static func serialize(_ deck: JSONValue) -> JSONValue {
    var result = deck
    let cards = (deck["cards"]?.arrayValue ?? []).map { card -> JSONValue in
      var serializedCard = card
      guard case .object(var data) = card["data"] ?? .null else { return card }
      let tagIds = (data["tags"]?.arrayValue ?? []).compactMap { $0["id"] }
      data.removeValue(forKey: "tags")
      // Extras live in a file of their own (see `LanguageExtras`)
      data.removeValue(forKey: "extra")
      data["tagIds"] = .array(tagIds)
      serializedCard["data"] = .object(data)
      return serializedCard
    }
    result["cards"] = .array(cards)
    return result
  }

  static func deserialize(_ serialized: JSONValue) -> JSONValue {
    let tags = serialized["tags"]?.arrayValue ?? []
    var tagMap: [String: JSONValue] = [:]
    for tag in tags {
      if let id = tag["id"]?.stringValue {
        tagMap[id] = tag
      }
    }

    var result = serialized
    let cards = (serialized["cards"]?.arrayValue ?? []).map { card -> JSONValue in
      var deserializedCard = card
      guard case .object(var data) = card["data"] ?? .null else { return card }
      let tagIds = (data["tagIds"]?.arrayValue ?? []).compactMap { $0.stringValue }
      data.removeValue(forKey: "tagIds")
      data.removeValue(forKey: "extra")
      data["tags"] = .array(tagIds.compactMap { tagMap[$0] })
      deserializedCard["data"] = .object(data)
      return deserializedCard
    }
    result["cards"] = .array(cards)
    result["tags"] = .array(tags)
    if result["settings"] == nil || result["settings"] == .null {
      result["settings"] = .object([:])
    }
    return result
  }
}

/// Swift port of packages/model-operations/src/languageExtras.ts.
///
/// The extras of a language (`LanguageExtras`) as JSON:
/// `{cards: {[cardId]: {extra: CardExtra}}}`, stored in
/// `/files/language-extras-{language}.json`.
enum LanguageExtras {
  static let empty: JSONValue = .object(["cards": .object([:])])

  /// `isEmptyExtra`: `nil`, `{}` and an object of nulls mean "no extra"
  static func isEmptyExtra(_ extra: JSONValue?) -> Bool {
    guard let object = extra?.objectValue else { return true }
    return object.values.allSatisfy { $0 == .null }
  }

  /// `mapLanguageExtras`: normalises whatever the extras file holds
  static func normalize(_ value: JSONValue?) -> JSONValue {
    guard let cards = value?["cards"]?.objectValue else { return empty }
    var result: [String: JSONValue] = [:]
    for (id, entry) in cards {
      if let extra = entry["extra"], extra.objectValue != nil, !isEmptyExtra(extra) {
        result[id] = .object(["extra": extra])
      }
    }
    return .object(["cards": .object(result)])
  }

  static func setCardExtra(_ extras: JSONValue, id: String, extra: JSONValue?) -> JSONValue {
    var cards = extras["cards"]?.objectValue ?? [:]
    if isEmptyExtra(extra) {
      cards.removeValue(forKey: id)
    } else {
      cards[id] = .object(["extra": extra!])
    }
    var result = extras.objectValue == nil ? empty : extras
    result["cards"] = .object(cards)
    return result
  }

  /// `splitExtras`: the deck without extras, and the extras it held
  static func split(_ deck: JSONValue) -> (deck: JSONValue, extras: JSONValue) {
    var extras: [String: JSONValue] = [:]
    var result = deck
    let cards = (deck["cards"]?.arrayValue ?? []).map { card -> JSONValue in
      guard case .object(var data) = card["data"] ?? .null,
            let extra = data.removeValue(forKey: "extra")
      else { return card }
      if let id = card["id"]?.stringValue, !isEmptyExtra(extra) {
        extras[id] = .object(["extra": extra])
      }
      var stripped = card
      stripped["data"] = .object(data)
      return stripped
    }
    if deck["cards"] != nil {
      result["cards"] = .array(cards)
    }
    return (result, .object(["cards": .object(extras)]))
  }

  /// `mergeExtras`: puts the extras into the cards of a deck. Extras of
  /// cards the deck doesn't have are ignored.
  static func merge(_ deck: JSONValue, _ extras: JSONValue) -> JSONValue {
    let byId = extras["cards"]?.objectValue ?? [:]
    var result = deck
    let cards = (deck["cards"]?.arrayValue ?? []).map { card -> JSONValue in
      guard case .object(var data) = card["data"] ?? .null else { return card }
      data.removeValue(forKey: "extra")
      if let id = card["id"]?.stringValue, let extra = byId[id]?["extra"], !isEmptyExtra(extra) {
        data["extra"] = extra
      }
      var merged = card
      merged["data"] = .object(data)
      return merged
    }
    if deck["cards"] != nil {
      result["cards"] = .array(cards)
    }
    return result
  }

  /// `pruneExtras`: keeps only the extras of the cards the deck has
  static func prune(_ extras: JSONValue, deck: JSONValue) -> JSONValue {
    let ids = Set((deck["cards"]?.arrayValue ?? []).compactMap { $0["id"]?.stringValue })
    let cards = (extras["cards"]?.objectValue ?? [:]).filter { ids.contains($0.key) }
    var result = extras.objectValue == nil ? empty : extras
    result["cards"] = .object(cards)
    return result
  }
}

enum AppClock {
  /// Overridable in tests
  nonisolated(unsafe) static var now: () -> Date = { Date() }

  /// `+new Date()`
  static func nowMs() -> Int64 {
    Int64((now().timeIntervalSince1970 * 1000).rounded(.down))
  }
}
