import SwiftUI

enum LanguagePickerKind: String, Identifiable {
  /// The language the user is learning
  case source
  /// The user's mother tongue
  case translation

  var id: String { rawValue }
}

/// LanguageSelectorModal + createLanguageList.ts, opened by
/// SourceLanguageButton.tsx and TargetLanguageButton.tsx.
struct LanguagePickerView: View {
  let kind: LanguagePickerKind
  let model: LookUpModel
  let i18n: I18n

  @Environment(\.dismiss) private var dismiss
  @State private var searchText = ""

  private struct Item: Identifiable {
    var code: String
    var label: String
    var alias: String
    var id: String { code }
  }

  private var selected: String {
    kind == .source ? model.preset.sourceLanguage : model.preset.translationLanguage
  }

  /// The `preferred` and `preferredTitle` the language buttons pass
  private var preferred: (codes: [String], title: String) {
    switch kind {
    case .source:
      let existing = model.deckLanguages
      return existing.isEmpty
        ? (Languages.resources.popularLanguages, i18n.t("languageSelector.popularLanguages"))
        : (existing, i18n.t("languageSelector.yourLanguages"))
    case .translation:
      let available = model.availableTranslationLanguages()
      if !available.isEmpty {
        return (available, i18n.t("languageSelector.preferredLanguages"))
      }
      let device = deviceLanguages
      return (
        device,
        model.preset.translationLanguage.isEmpty && !device.isEmpty
          ? i18n.t("languageSelector.deviceLanguage")
          : i18n.t("languageSelector.preferredLanguages")
      )
    }
  }

  /// `getDeviceLanguage`: the device languages Vocably can translate to
  private var deviceLanguages: [String] {
    var result: [String] = []
    for tag in Locale.preferredLanguages {
      let parts = tag.split(separator: "-").map(String.init)
      let candidates = [parts.prefix(2).joined(separator: "-"), parts.first ?? ""]
      if let code = candidates.first(where: Languages.isGoogleLanguage), !result.contains(code) {
        result.append(code)
      }
    }
    return result
  }

  private var allItems: [Item] {
    Languages.resources.languages
      .map { language in
        let label = Languages.name(language.code, i18n: i18n)
        return Item(code: language.code, label: label, alias: "\(language.english) \(language.local)")
      }
      .sorted { $0.label.localizedCompare($1.label) == .orderedAscending }
  }

  private var filteredItems: [Item] {
    let query = searchText.lowercased()
    guard !query.isEmpty else { return allItems }
    return allItems.filter { "\($0.label) \($0.alias)".lowercased().contains(query) }
  }

  var body: some View {
    let items = filteredItems
    let itemsByCode = Dictionary(items.map { ($0.code, $0) }, uniquingKeysWith: { a, _ in a })
    let preferred = preferred

    NavigationStack {
      List {
        if let selectedItem = itemsByCode[selected] {
          Section(i18n.t("languageSelector.selected")) {
            row(selectedItem)
          }
        }

        let preferredItems = preferred.codes.filter { $0 != selected }.compactMap { itemsByCode[$0] }
        if !preferredItems.isEmpty {
          Section(preferred.title) {
            ForEach(preferredItems) { row($0) }
          }
        }

        Section(i18n.t("languageSelector.availableLanguages")) {
          ForEach(items) { row($0) }
        }
      }
      .searchable(text: $searchText, prompt: i18n.t("languageSelector.search"))
      .navigationTitle(kind == .source ? i18n.t("languageSelector.studyLanguage") : i18n.t("languageSelector.motherTongue"))
      .navigationBarTitleDisplayMode(.inline)
      .toolbar {
        ToolbarItem(placement: .cancellationAction) {
          Button(i18n.t("common.cancel")) { dismiss() }
            .accessibilityIdentifier("language-selector-cancel")
        }
      }
    }
  }

  private func row(_ item: Item) -> some View {
    Button {
      switch kind {
      case .source: model.setSourceLanguage(item.code)
      case .translation: model.setTranslationLanguage(item.code)
      }
      dismiss()
    } label: {
      HStack {
        VStack(alignment: .leading, spacing: 2) {
          Text(item.label).foregroundStyle(Theme.onBackground)
          Text(item.alias).font(.caption).foregroundStyle(Theme.onSurface)
        }
        Spacer()
        if item.code == selected {
          Image(systemName: "checkmark").foregroundStyle(Theme.primary)
        }
      }
    }
    .accessibilityIdentifier("language-option-\(item.code)")
  }
}
