import SwiftUI

/// Everything the screens need, built from the storage shared with the app.
/// The counterpart of the provider stack in
/// mobile-app/src/ShareIntent/ShareExtensionAppBase.tsx.
@MainActor
struct ExtensionEnvironment {
  let storage: KeyValueStorage
  let authStatus: AuthStatus
  let i18n: I18n
  let api: VocablyAPI
  let tokenProvider: AuthTokenProvider

  static func make() -> ExtensionEnvironment? {
    guard let appGroup = Bundle.main.object(forInfoDictionaryKey: "AppGroupIdentifier") as? String,
          let storage = SharedMMKVStorage(appGroupIdentifier: appGroup)
    else {
      return nil
    }

    let tokenProvider = AuthTokenProvider(storage: storage, clientId: Env.userPoolClientId, region: Env.cognitoRegion)
    var api = VocablyAPI(publicBaseUrl: Env.publicApiBaseUrl, baseUrl: Env.apiBaseUrl)
    api.idToken = { forceRefresh in try await tokenProvider.idToken(forceRefresh: forceRefresh) }

    return ExtensionEnvironment(
      storage: storage,
      authStatus: AuthStatus(json: storage.json(forKey: StorageKeys.authStatus)),
      i18n: I18n(locale: I18n.detectLocale(storage: storage)),
      api: api,
      tokenProvider: tokenProvider
    )
  }
}

/// `Login` from mobile-app/src/ShareIntent/Login.tsx: signed-in and anonymous
/// users get the look up screen, everyone else is asked to sign in in the app.
struct ExtensionView: View {
  let host: HostActions

  private enum Phase {
    case checking
    case signedOut
    case ready(LookUpModel)
  }

  @State private var environment = ExtensionEnvironment.make()
  @State private var phase: Phase = .checking

  var body: some View {
    let i18n = environment?.i18n ?? I18n(locale: I18n.detectLocale(storage: nil))

    Group {
      switch phase {
      case .checking:
        ProgressView(i18n.t("auth.authenticating"))
          .frame(maxWidth: .infinity, maxHeight: .infinity)
      case .signedOut:
        LoginPromptView(i18n: i18n, onClose: { host.finish(nil) })
      case .ready(let model):
        LookUpView(model: model, i18n: i18n, host: host)
      }
    }
    .background(Theme.background)
    .task {
      await resolvePhase()
    }
  }

  private func resolvePhase() async {
    guard let environment, let storageId = environment.authStatus.storageId else {
      phase = .signedOut
      return
    }

    if case .loggedIn = environment.authStatus {
      // A session the refresh token can't renew means the user was signed out
      do {
        _ = try await environment.tokenProvider.idToken()
      } catch AuthTokenError.loggedOut {
        phase = .signedOut
        return
      } catch {
        // Offline or Cognito unavailable: the look up still works, the sync
        // will be retried later by the extension or the app
      }
    }

    let deckStore = DeckStore(storage: environment.storage, authStatus: environment.authStatus, api: environment.api)
    let model = LookUpModel(
      text: host.inputText,
      storage: environment.storage,
      api: environment.api,
      deckStore: deckStore,
      presetStore: PresetStore(storage: environment.storage, storageId: storageId),
      cardsLimit: CardsLimit(json: environment.storage.json(forKey: StorageKeys.cardsLimit))
    )
    phase = .ready(model)
    await model.start()
  }
}

/// `Login` from mobile-app/src/ShareIntent/Login.tsx
struct LoginPromptView: View {
  let i18n: I18n
  let onClose: () -> Void

  @Environment(\.openURL) private var openURL

  var body: some View {
    VStack(spacing: 8) {
      HStack {
        Spacer()
        Button(action: onClose) {
          Image(systemName: "xmark")
            .font(.title3)
            .foregroundStyle(Theme.onSurface)
            .padding(12)
        }
        .accessibilityIdentifier("translate-login-close")
        .accessibilityLabel(i18n.t("common.close"))
      }
      Spacer()
      Text(i18n.t("shareIntent.login.openVocablyToSignIn"))
        .font(.body)
        .foregroundStyle(Theme.onBackground)
        .multilineTextAlignment(.center)
        .padding(.horizontal, 24)
      Button(i18n.t("shareIntent.login.openVocably")) {
        // The same deep link the Android share screen uses
        openURL(URL(string: "vocably-pro://login")!)
      }
      .buttonStyle(.borderedProminent)
      .tint(Theme.primary)
      .accessibilityIdentifier("translate-login-open-vocably")
      Spacer()
    }
    .frame(maxWidth: .infinity, maxHeight: .infinity)
  }
}
