import ExtensionKit
import SwiftUI
import TranslationUIProvider

/// Vocably as the system translation app (Settings → Apps → Default Apps →
/// Translation). iOS shows this extension when the user picks "Translate" on
/// selected text in any app.
@main
final class VocablyTranslationProvider: TranslationUIProviderExtension {
  required init() {}

  var body: some TranslationUIProviderExtensionScene {
    TranslationUIProviderSelectedTextScene { context in
      RootView(context: context)
    }
  }
}

/// Gives the host's context to the views without tying them to the
/// TranslationUIProvider framework.
struct HostActions {
  var inputText: String
  var allowsReplacement: Bool
  var finish: (_ replacement: String?) -> Void
  var expand: () -> Void
}

struct RootView: View {
  let context: TranslationUIProviderContext

  var body: some View {
    ExtensionView(host: HostActions(
      inputText: String(context.inputText?.characters ?? AttributedString().characters),
      allowsReplacement: context.allowsReplacement,
      finish: { replacement in
        context.finish(translation: replacement.map { AttributedString($0) })
      },
      expand: { context.expandSheet() }
    ))
  }
}
