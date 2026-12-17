import SwiftUI

/// AnalyzeResultItem.tsx + CardListItem.tsx: the card on the left, the
/// add/remove and tags buttons on the right.
struct ResultItemView: View {
  let card: AssociatedCard
  let model: LookUpModel
  let i18n: I18n

  @State private var showsTags = false

  private var isRtl: Bool { Languages.isRtl(card.language) }

  var body: some View {
    VStack(alignment: .leading, spacing: 0) {
      if model.limitReached.contains(card.id) {
        LimitBanner(cards: model.deckCards, limit: model.cardsLimit, i18n: i18n)
          .padding(.horizontal, Theme.padding)
          .padding(.top, 12)
      }

      HStack(alignment: .top, spacing: 8) {
        cardContent
          .padding(.top, 12)
          .padding(.bottom, 16)
          .frame(maxWidth: .infinity, alignment: .leading)

        VStack(spacing: 8) {
          Button {
            model.toggle(card)
          } label: {
            Image(systemName: card.cardId == nil ? "plus.circle" : "bookmark.fill")
              .font(.system(size: 24))
              .foregroundStyle(Theme.primary)
              .frame(width: 40, height: 40)
              .contentTransition(.symbolEffect(.replace))
          }
          .accessibilityIdentifier("analyze-result-toggle-\(card.source)")

          if card.cardId != nil {
            Button {
              showsTags = true
            } label: {
              Image(systemName: "tag")
                .font(.system(size: 22))
                .foregroundStyle(Theme.primary)
                .frame(width: 40, height: 40)
            }
            .accessibilityIdentifier("analyze-result-tags-\(card.source)")
          }
        }
        .padding(.top, 8)
      }
      .padding(.leading, Theme.padding)
      .padding(.trailing, 12)
    }
    .sheet(isPresented: $showsTags) {
      TagsView(card: card, model: model, i18n: i18n)
        .presentationDetents([.medium, .large])
    }
  }

  // MARK: CardListItem

  private var cardContent: some View {
    VStack(alignment: .leading, spacing: 7) {
      header
      definitions
      relatedWords
      if let example = card.card["example"]?.stringValue, !example.isEmpty {
        VStack(alignment: .leading, spacing: 5) {
          Text(i18n.t("common.examples")).bold()
          bulletList(TextHelpers.explode(example), color: Theme.onSurface)
            .environment(\.layoutDirection, isRtl ? .rightToLeft : .leftToRight)
        }
        .foregroundStyle(Theme.onSurface)
      }
      if !card.tags.isEmpty {
        FlowLayout(spacing: 8) {
          ForEach(card.tags.map(Tag.init(json:))) { tag in
            TagChip(title: tag.title) {
              model.setTags(card.tags.map(Tag.init(json:)).filter { $0.id != tag.id }, for: card)
            }
            .accessibilityIdentifier("card-tag-remove-\(tag.title)")
          }
        }
        .padding(.top, 5)
      }
    }
  }

  /// CardListItemHeader.tsx
  private var header: some View {
    let data = card.card
    let source = data["source"]?.stringValue ?? ""

    return VStack(alignment: .leading, spacing: 4) {
      HStack(alignment: .firstTextBaseline, spacing: 10) {
        HStack(alignment: .firstTextBaseline, spacing: 6) {
          if Languages.isTTSLanguage(card.language) {
            PlaySoundButton(text: source, language: card.language, player: model.soundPlayer)
              // Above the selectable text, so the extended tap area reaches over it
              // (`zIndex: 1` in PlaySound.tsx)
              .zIndex(1)
          }
          Text(source)
            .font(.system(size: 24))
            .foregroundStyle(Theme.secondary)
            .textSelection(.enabled)
            .environment(\.layoutDirection, isRtl ? .rightToLeft : .leftToRight)
        }
        if model.cardsLimit == .unlimited, let frequency = data["frequency"]?.numberValue {
          FrequencyView(frequency: frequency, i18n: i18n)
        }
      }

      let details = headerDetails(data)
      if !details.isEmpty {
        Text(details)
          .foregroundStyle(Theme.onSurface)
      }
    }
  }

  /// ipa, gender, part of speech, tenses and plural form
  private func headerDetails(_ data: JSONValue) -> String {
    var parts: [String] = []
    if let ipa = data["ipa"]?.stringValue, !ipa.isEmpty {
      parts.append("/\(TextHelpers.sanitizeTranscript(ipa))/")
    }
    if let g = data["g"]?.stringValue, !g.isEmpty {
      parts.append("(\(g))")
    }
    if let partOfSpeech = data["partOfSpeech"]?.stringValue, !partOfSpeech.isEmpty {
      parts.append(i18n.t("language.\(partOfSpeech)", fallback: partOfSpeech))
    }
    if data["number"]?.stringValue == "singular", TextHelpers.isGoodPlural(data["pluralForm"]?.stringValue) {
      parts.append(i18n.t("common.plural", ["value": data["pluralForm"]?.stringValue ?? ""]))
    }

    var lines = [parts.joined(separator: " ")]
    if let present = data["presentTenses"]?.stringValue, !present.isEmpty {
      lines.append(i18n.t("common.presentTenses", ["value": present]))
    }
    if data["tense"]?.stringValue == "present", let past = data["pastTenses"]?.stringValue, !past.isEmpty {
      lines.append(i18n.t("common.pastTenses", ["value": past]))
    }
    return lines.filter { !$0.isEmpty }.joined(separator: "\n")
  }

  /// CardDefinition.tsx: the translation, then the definitions
  private var definitions: some View {
    let translation = card.card["translation"]?.stringValue ?? ""
    let definitions = TextHelpers.explode(card.card["definition"]?.stringValue ?? "")
    let lines = (translation.isEmpty ? [] : [translation]) + definitions

    return VStack(alignment: .leading, spacing: 2) {
      ForEach(Array(lines.enumerated()), id: \.offset) { index, line in
        HStack(alignment: .firstTextBaseline, spacing: 4) {
          if lines.count > 1 {
            Text("\u{2022}")
          }
          Text(line)
            .textSelection(.enabled)
        }
        .foregroundStyle(index == 0 && !translation.isEmpty ? Theme.secondary : Theme.onSurface)
      }
    }
  }

  /// RelatedWords.tsx: the card synonyms as flat chips. Unlike the app, they
  /// can't be looked up from here.
  @ViewBuilder
  private var relatedWords: some View {
    let words = (card.card["extra"]?["synonyms"]?.arrayValue ?? []).compactMap(\.stringValue)
    if !words.isEmpty {
      FlowLayout(spacing: 5) {
        Text(i18n.t("cardDefinition.relatedWords"))
          .font(.subheadline)
          .foregroundStyle(Theme.onSurface)
          .padding(.vertical, 2)
        ForEach(words, id: \.self) { word in
          Text(word)
            .font(.subheadline)
            .foregroundStyle(Theme.secondary)
            .padding(.horizontal, 7)
            .padding(.vertical, 2)
            .background(Theme.inputBackground, in: RoundedRectangle(cornerRadius: 4))
        }
      }
      .padding(.top, 1)
    }
  }

  private func bulletList(_ lines: [String], color: Color) -> some View {
    VStack(alignment: .leading, spacing: 2) {
      ForEach(Array(lines.enumerated()), id: \.offset) { _, line in
        HStack(alignment: .firstTextBaseline, spacing: 4) {
          if lines.count > 1 {
            Text("\u{2022}")
          }
          Text(line).textSelection(.enabled)
        }
        .foregroundStyle(color)
      }
    }
  }
}

/// PlaySound.tsx: plays the pronunciation, tap again to stop
struct PlaySoundButton: View {
  let text: String
  let language: String
  let player: SoundPlayer

  var body: some View {
    let isPlaying = player.isPlaying(text, language: language)
    let hasFailed = player.hasFailed(text, language: language)

    Button {
      player.toggle(text, language: language)
    } label: {
      // A fixed width, so switching icons doesn't move the text. The speaker
      // is wider than the circles, hence the smaller size.
      Image(systemName: isPlaying ? "speaker.wave.2.fill" : hasFailed ? "exclamationmark.circle" : "play.circle.fill")
        .font(.system(size: isPlaying ? 15 : 19))
        .frame(width: 20)
        .foregroundStyle(hasFailed ? Theme.error : Theme.onBackground)
        .contentTransition(.symbolEffect(.replace))
        .offset(y: isPlaying ? -2 : 0)
        // `hitSlop={20}` from PlaySound.tsx: a larger tap area without moving the icon
        .padding(14)
        .contentShape(Rectangle())
        .padding(-14)
    }
    .buttonStyle(IconButtonStyle())
    .accessibilityIdentifier("play-sound")
  }
}

/// `iconButtonOpacity` and `pressedIconButtonOpacity` from stupidConstants.ts
private struct IconButtonStyle: ButtonStyle {
  func makeBody(configuration: Configuration) -> some View {
    configuration.label
      .opacity(configuration.isPressed ? 0.25 : 0.5)
  }
}

/// FrequencyIndicator.tsx: three bars, 1 (rare) to 10 (most common)
struct FrequencyView: View {
  let frequency: Double
  let i18n: I18n

  /// `frequencyToLevel`
  private var level: Int {
    if frequency >= 8 { return 3 }
    if frequency >= 5 { return 2 }
    return 1
  }

  var body: some View {
    HStack(alignment: .bottom, spacing: 2) {
      ForEach(0..<3) { index in
        RoundedRectangle(cornerRadius: 1)
          .fill(index < level ? Theme.primary : Theme.onSurface.opacity(0.3))
          .frame(width: 3, height: [5, 8, 11][index])
      }
    }
    .accessibilityElement()
    .accessibilityLabel(i18n.t("common.frequency_\(level)"))
    .accessibilityIdentifier("frequency-indicator")
  }
}

/// AddLimitationMessage.tsx
struct LimitBanner: View {
  let cards: [JSONValue]
  let limit: CardsLimit
  let i18n: I18n

  var body: some View {
    if case .limited(let maxCards, let cardsPerDay) = limit {
      let key = cards.count > maxCards ? "cardsLimit.collectionHasMoreThan" : "cardsLimit.collectionHas"
      let text = i18n.t(key, count: cardsPerDay, ["maxCards": String(maxCards)])
        .replacingOccurrences(of: "<bold>", with: "**")
        .replacingOccurrences(of: "</bold>", with: "**")

      VStack(alignment: .leading, spacing: 8) {
        Text((try? AttributedString(markdown: text)) ?? AttributedString(text))
        Text(i18n.t("cardsLimit.openVocablySettings"))
      }
      .foregroundStyle(Theme.onBackground)
      .padding(16)
      .frame(maxWidth: .infinity, alignment: .leading)
      .background(Theme.level2, in: RoundedRectangle(cornerRadius: 12))
    }
  }
}

/// ui/Tag.tsx
struct TagChip: View {
  let title: String
  let onClose: () -> Void

  var body: some View {
    HStack(spacing: 4) {
      Text(title)
        .font(.subheadline)
      Button(action: onClose) {
        Image(systemName: "xmark")
          .font(.system(size: 10, weight: .bold))
      }
    }
    .foregroundStyle(Theme.onBackground)
    .padding(.horizontal, 10)
    .padding(.vertical, 6)
    .background(Theme.inputBackground, in: Capsule())
  }
}

/// TagsSelector.tsx: pick the tags of a saved card or create a new one
struct TagsView: View {
  let card: AssociatedCard
  let model: LookUpModel
  let i18n: I18n

  @Environment(\.dismiss) private var dismiss
  @State private var newTagTitle = ""

  private var selectedIds: Set<String> {
    Set(currentTags().map(\.id))
  }

  var body: some View {
    NavigationStack {
      List {
        Section {
          HStack {
            TextField(i18n.t("tagMenu.newTagName"), text: $newTagTitle)
              .onSubmit(addTag)
              .accessibilityIdentifier("tags-new-tag-input")
            Button(i18n.t("tagMenu.add"), action: addTag)
              .disabled(newTagTitle.trimmingCharacters(in: .whitespaces).isEmpty)
              .accessibilityIdentifier("tags-new-tag-add")
          }
        } footer: {
          if model.deckTags.isEmpty {
            Text(i18n.t("tagMenu.intro"))
          }
        }

        if !model.deckTags.isEmpty {
          Section {
            ForEach(model.deckTags) { tag in
              Button {
                toggle(tag)
              } label: {
                HStack {
                  Text(tag.title).foregroundStyle(Theme.onBackground)
                  Spacer()
                  if selectedIds.contains(tag.id) {
                    Image(systemName: "checkmark").foregroundStyle(Theme.primary)
                  }
                }
              }
              .accessibilityIdentifier("tags-option-\(tag.title)")
            }
          }
        }
      }
      .toolbar {
        ToolbarItem(placement: .confirmationAction) {
          Button(i18n.t("common.done")) { dismiss() }
            .accessibilityIdentifier("tags-done")
        }
      }
    }
  }

  /// The tags as they are now in the deck, so consecutive toggles build on each other
  private func currentTags() -> [Tag] {
    let deckCard = model.deckCards.first { $0["id"]?.stringValue == card.cardId }
    return (deckCard?["data"]?["tags"]?.arrayValue ?? card.tags).map(Tag.init(json:))
  }

  private func toggle(_ tag: Tag) {
    var tags = currentTags()
    if let index = tags.firstIndex(where: { $0.id == tag.id }) {
      tags.remove(at: index)
    } else {
      tags.append(tag)
    }
    var updated = card
    updated.card["tags"] = .array(currentTags().map(\.json))
    model.setTags(tags, for: updated)
  }

  private func addTag() {
    var updated = card
    updated.card["tags"] = .array(currentTags().map(\.json))
    model.addTag(title: newTagTitle, to: updated)
    newTagTitle = ""
  }
}

/// Wraps its children onto new lines, like `flexWrap: 'wrap'`
struct FlowLayout: Layout {
  var spacing: CGFloat = 8

  func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
    let rows = arrange(proposal: proposal, subviews: subviews)
    let height = rows.map(\.height).reduce(0, +) + spacing * CGFloat(max(rows.count - 1, 0))
    let width = rows.map(\.width).max() ?? 0
    return CGSize(width: proposal.width ?? width, height: height)
  }

  func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
    var y = bounds.minY
    for row in arrange(proposal: ProposedViewSize(width: bounds.width, height: nil), subviews: subviews) {
      var x = bounds.minX
      for index in row.indices {
        let size = subviews[index].sizeThatFits(.unspecified)
        subviews[index].place(at: CGPoint(x: x, y: y), proposal: ProposedViewSize(size))
        x += size.width + spacing
      }
      y += row.height + spacing
    }
  }

  private struct Row {
    var indices: [Int] = []
    var width: CGFloat = 0
    var height: CGFloat = 0
  }

  private func arrange(proposal: ProposedViewSize, subviews: Subviews) -> [Row] {
    let maxWidth = proposal.width ?? .infinity
    var rows: [Row] = [Row()]
    for index in subviews.indices {
      let size = subviews[index].sizeThatFits(.unspecified)
      if !rows[rows.count - 1].indices.isEmpty, rows[rows.count - 1].width + spacing + size.width > maxWidth {
        rows.append(Row())
      }
      var row = rows[rows.count - 1]
      row.width += (row.indices.isEmpty ? 0 : spacing) + size.width
      row.height = max(row.height, size.height)
      row.indices.append(index)
      rows[rows.count - 1] = row
    }
    return rows.filter { !$0.indices.isEmpty }
  }
}
