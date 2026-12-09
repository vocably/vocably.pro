import SwiftUI

/// The shared look up screen, LookUpScreen.tsx with `isSharedLookUp`.
struct LookUpView: View {
  let model: LookUpModel
  let i18n: I18n
  let host: HostActions

  @State private var picker: LanguagePickerKind?

  var body: some View {
    VStack(spacing: 0) {
      header
      ScrollView {
        content
          .padding(.bottom, Theme.padding)
      }
    }
    .background(Theme.background)
    .sheet(item: $picker) { kind in
      LanguagePickerView(kind: kind, model: model, i18n: i18n)
    }
  }

  // MARK: Header

  private var header: some View {
    // The system sheet shows the app name and a close button above this view
    VStack(spacing: 12) {
      if host.allowsReplacement, let replacement {
        HStack {
          Spacer()
          Button(i18n.t("translateExtension.replaceWithTranslation")) {
            host.finish(replacement)
          }
          .foregroundStyle(Theme.primary)
          .accessibilityIdentifier("translate-replace")
        }
      }

      languageBar
    }
    .padding(.horizontal, 16)
    .padding(.top, 16)
    .padding(.bottom, 20)
    .background(Theme.level1)
  }

  /// TranslationPresetFormCompact.tsx, without the reverse direction
  private var languageBar: some View {
    HStack(spacing: 8) {
      languageButton(
        model.preset.sourceLanguage,
        placeholder: i18n.t("languageSelector.select"),
        id: "source-language-button"
      ) {
        picker = .source
      }
      Image(systemName: "arrow.right")
        .foregroundStyle(Theme.onSurface)
        .accessibilityHidden(true)
      languageButton(
        model.preset.translationLanguage,
        placeholder: i18n.t("languageSelector.select"),
        id: "target-language-button"
      ) {
        picker = .translation
      }
    }
  }

  private func languageButton(_ code: String, placeholder: String, id: String, action: @escaping () -> Void) -> some View {
    Button(action: action) {
      Text(code.isEmpty ? placeholder : Languages.name(code, i18n: i18n))
        .lineLimit(1)
        .minimumScaleFactor(0.8)
        .frame(maxWidth: .infinity)
        .padding(.vertical, 8)
        .foregroundStyle(Theme.primary)
        .background(Theme.inputBackground, in: Capsule())
    }
    .accessibilityIdentifier(id)
  }

  /// The translation of the first card, offered to replace the selected text
  private var replacement: String? {
    guard case .loaded(let analysis) = model.analysis,
          let translation = analysis.items.first?.translation,
          !translation.isEmpty
    else {
      return nil
    }
    return translation
  }

  // MARK: Content

  @ViewBuilder
  private var content: some View {
    if !model.hasLanguages {
      message(model.preset.sourceLanguage.isEmpty
        ? i18n.t("lookUp.selectLanguageLearning")
        : i18n.t("lookUp.selectMotherTongue"))
    } else {
      switch model.analysis {
      case .idle:
        message(i18n.t("translateExtension.nothingSelected"))
      case .analyzing:
        SkeletonView()
          .padding(.horizontal, Theme.padding)
          .padding(.top, 28)
      case .failed(let diagnostic):
        VStack(spacing: 12) {
          message(i18n.t("lookUp.lookUpFailedMessage"))
          // Technical detail for bug reports
          Text(diagnostic)
            .font(.caption2.monospaced())
            .foregroundStyle(Theme.onSurface.opacity(0.7))
            .multilineTextAlignment(.center)
            .textSelection(.enabled)
            .padding(.horizontal, Theme.padding)
            .accessibilityIdentifier("translate-error-detail")
          Button(i18n.t("error.tryAgain")) { model.lookUp() }
            .foregroundStyle(Theme.primary)
            .accessibilityIdentifier("translate-retry")
        }
      case .loaded(let analysis):
        results(analysis)
      }
    }
  }

  private func message(_ text: String) -> some View {
    Text(text)
      .foregroundStyle(Theme.onBackground)
      .multilineTextAlignment(.center)
      .frame(maxWidth: .infinity)
      .padding(.horizontal, Theme.padding)
      .padding(.top, 32)
  }

  @ViewBuilder
  private func results(_ analysis: Analysis) -> some View {
    VStack(alignment: .leading, spacing: 0) {
      CardList(
        cards: model.associatedCards(analysis.items, sourceLanguage: analysis.sourceLanguage),
        model: model,
        i18n: i18n
      )

      switch model.explain {
      case .empty:
        EmptyView()
      case .loading:
        ThinkingView(message: i18n.t("lookUp.conductingAnalysis"))
          .padding(.horizontal, Theme.padding)
          .padding(.top, 8)
      case .loaded(let explanation, _):
        if !explanation.isEmpty {
          ExplanationView(explanation: explanation, i18n: i18n, storage: model.storage)
            .padding(.horizontal, Theme.padding)
            .padding(.top, 8)
            .padding(.bottom, 16)
        } else {
          Divider().overlay(Theme.divider)
        }
        CardList(
          cards: model.associatedCards(model.unitItems, sourceLanguage: analysis.sourceLanguage),
          model: model,
          i18n: i18n
        )
        if !model.pendingUnits.isEmpty {
          pendingUnits
        }
      }
    }
  }

  /// The "generating" block of UnitsOfSpeechAnalyze.tsx
  private var pendingUnits: some View {
    VStack(alignment: .leading, spacing: 16) {
      ThinkingView(message: i18n.t("generateCards.generating"))
      VStack(alignment: .leading, spacing: 4) {
        Text(i18n.t("generateCards.followingWillBeGenerated"))
        ForEach(model.pendingUnits, id: \.self) { unit in
          Text("- \(unit.headword)")
        }
      }
      .foregroundStyle(Theme.onBackground)
      .padding(.leading, 16)
    }
    .padding(.horizontal, Theme.padding)
    .padding(.top, 8)
  }
}

/// `AnalyzeResult`: the cards separated by dividers
private struct CardList: View {
  let cards: [AssociatedCard]
  let model: LookUpModel
  let i18n: I18n

  var body: some View {
    ForEach(Array(cards.enumerated()), id: \.element.id) { index, card in
      if index > 0 {
        Divider().overlay(Theme.divider)
      }
      ResultItemView(card: card, model: model, i18n: i18n)
    }
  }
}

/// Chat/Thinking.tsx
struct ThinkingView: View {
  let message: String

  var body: some View {
    HStack(spacing: 16) {
      ProgressView()
      Text(message)
        .font(.system(size: 16))
        .foregroundStyle(Theme.onBackground)
    }
    .padding(16)
    .background(Theme.level5, in: RoundedRectangle(cornerRadius: 16))
  }
}

/// CardSkeletonLoader.tsx
struct SkeletonView: View {
  @State private var dimmed = true

  var body: some View {
    VStack(alignment: .leading, spacing: 6) {
      HStack(spacing: 6) {
        bar(width: 22, height: 22)
        bar(width: 140, height: 22)
      }
      bar(width: 220, height: 18)
      bar(width: nil, height: 18)
        .padding(.trailing, 40)
      bar(width: 220, height: 18)
    }
    .opacity(dimmed ? 0.1 : 0.3)
    .onAppear {
      withAnimation(.easeInOut(duration: 0.8).repeatForever()) {
        dimmed = false
      }
    }
    .accessibilityHidden(true)
  }

  private func bar(width: CGFloat?, height: CGFloat) -> some View {
    RoundedRectangle(cornerRadius: 4)
      .fill(Theme.onBackground)
      .frame(maxWidth: width ?? .infinity, minHeight: height, maxHeight: height)
      .frame(width: width)
  }
}
