import Foundation

/// Swift port of mobile-app/src/deckTransformations.ts.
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

enum AppClock {
  /// Overridable in tests
  nonisolated(unsafe) static var now: () -> Date = { Date() }

  /// `+new Date()`
  static func nowMs() -> Int64 {
    Int64((now().timeIntervalSince1970 * 1000).rounded(.down))
  }
}
