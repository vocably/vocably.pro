import SwiftUI

/// LookUpScreen/SentenceExplanation.tsx: a collapsible markdown explanation.
/// The collapsed state is shared with the app.
struct ExplanationView: View {
  let explanation: String
  let i18n: I18n
  let storage: KeyValueStorage

  @State private var isExpanded = true

  var body: some View {
    VStack(alignment: .leading, spacing: 0) {
      Button {
        withAnimation(.easeInOut(duration: 0.25)) {
          isExpanded.toggle()
        }
        storage.set(!isExpanded, forKey: StorageKeys.explanationCollapsed)
      } label: {
        HStack(spacing: 8) {
          Text(i18n.t("lookUp.explanationTitle"))
            .font(.subheadline.weight(.medium))
            .frame(maxWidth: .infinity, alignment: .leading)
          Image(systemName: "chevron.down")
            .rotationEffect(.degrees(isExpanded ? 180 : 0))
        }
        .foregroundStyle(Theme.onSurface)
        .padding(.horizontal, 16)
        .padding(.vertical, 10)
        .contentShape(Rectangle())
      }
      .buttonStyle(.plain)
      .accessibilityIdentifier("lookup-explanation-toggle")
      .accessibilityValue(isExpanded ? "expanded" : "collapsed")

      if isExpanded {
        MarkdownText(markdown: explanation)
          .padding(.horizontal, 16)
          .padding(.bottom, 14)
          .transition(.opacity)
      }
    }
    .background(Theme.level2, in: RoundedRectangle(cornerRadius: 12))
    .clipShape(RoundedRectangle(cornerRadius: 12))
    .onAppear {
      isExpanded = storage.bool(forKey: StorageKeys.explanationCollapsed) != true
    }
  }
}

/// Renders the block-level markdown the explain endpoint returns: paragraphs,
/// bullet and numbered lists, with inline emphasis.
struct MarkdownText: View {
  let markdown: String

  private enum Block: Hashable {
    case paragraph(String)
    case bullet(String)
    case numbered(String, String)
    case heading(String)
  }

  private var blocks: [Block] {
    var result: [Block] = []
    var paragraph: [String] = []

    func flushParagraph() {
      if !paragraph.isEmpty {
        result.append(.paragraph(paragraph.joined(separator: " ")))
        paragraph = []
      }
    }

    for rawLine in markdown.components(separatedBy: .newlines) {
      let line = rawLine.trimmingCharacters(in: .whitespaces)
      if line.isEmpty || line == "---" || line == "***" {
        flushParagraph()
      } else if line.hasPrefix("#") {
        flushParagraph()
        result.append(.heading(line.drop(while: { $0 == "#" }).trimmingCharacters(in: .whitespaces)))
      } else if line.hasPrefix("- ") || line.hasPrefix("* ") || line.hasPrefix("+ ") {
        flushParagraph()
        result.append(.bullet(String(line.dropFirst(2))))
      } else if let match = line.firstMatch(of: /^(\d+)[.)]\s+(.*)$/) {
        flushParagraph()
        result.append(.numbered(String(match.1), String(match.2)))
      } else {
        paragraph.append(line)
      }
    }
    flushParagraph()
    return result
  }

  var body: some View {
    VStack(alignment: .leading, spacing: 8) {
      ForEach(Array(blocks.enumerated()), id: \.offset) { _, block in
        switch block {
        case .paragraph(let text):
          inline(text)
        case .heading(let text):
          inline(text).bold()
        case .bullet(let text):
          HStack(alignment: .firstTextBaseline, spacing: 8) {
            Circle().fill(Theme.primary).frame(width: 4, height: 4).alignmentGuide(.firstTextBaseline) { $0[.bottom] + 4 }
            inline(text)
          }
        case .numbered(let number, let text):
          HStack(alignment: .firstTextBaseline, spacing: 8) {
            Text("\(number).").foregroundStyle(Theme.primary)
            inline(text)
          }
        }
      }
    }
    .font(.system(size: 16))
    .foregroundStyle(Theme.onSurface)
    .textSelection(.enabled)
  }

  private func inline(_ text: String) -> Text {
    let options = AttributedString.MarkdownParsingOptions(interpretedSyntax: .inlineOnlyPreservingWhitespace)
    if let attributed = try? AttributedString(markdown: text, options: options) {
      return Text(attributed)
    }
    return Text(text)
  }
}
