import UIKit
internal import Expo
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider

// ExpoAppDelegate forwards UIApplicationDelegate events to Expo modules,
// including remote notification registration for expo-notifications.
@main
class AppDelegate: ExpoAppDelegate {
  var window: UIWindow?

  var reactNativeDelegate: ExpoReactNativeFactoryDelegate?
  var reactNativeFactory: RCTReactNativeFactory?
  var launchOptions: [UIApplication.LaunchOptionsKey: Any]?

  public override func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    // Must be set before the first `fetch` creates Expo's URL session.
    ExpoFetchCustomExtension.setCustomURLSessionConfigurationProvider {
      makeFetchSessionConfiguration()
    }

    let delegate = ReactNativeDelegate()
    let factory = ExpoReactNativeFactory(delegate: delegate)
    delegate.dependencyProvider = RCTAppDependencyProvider()

    reactNativeDelegate = delegate
    reactNativeFactory = factory
    // React Native starts in SceneDelegate once the window scene connects.
    self.launchOptions = launchOptions

    return super.application(application, didFinishLaunchingWithOptions: launchOptions)
  }
}

/// The session of Expo's `fetch`, which replaces the global one: Expo's defaults
/// without the system HTTP cache.
///
/// Expo's `fetch` ignores `cache: 'no-store'`. With the system cache on, iOS
/// answers a 304 to the `If-None-Match` of `@vocably/api` with a 200, the
/// current ETag and whatever old body it has cached, and the next sync saves
/// that old deck over the current one.
private func makeFetchSessionConfiguration() -> URLSessionConfiguration {
  let configuration = URLSessionConfiguration.default
  configuration.httpShouldSetCookies = true
  configuration.httpCookieAcceptPolicy = .always
  configuration.httpCookieStorage = HTTPCookieStorage.shared
  configuration.urlCache = nil
  configuration.requestCachePolicy = .reloadIgnoringLocalCacheData
  return configuration
}

// The iOS 27 SDK requires the UIScene life cycle, so the window lives here.
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
  var window: UIWindow?

  func scene(
    _ scene: UIScene,
    willConnectTo session: UISceneSession,
    options connectionOptions: UIScene.ConnectionOptions
  ) {
    guard
      let windowScene = scene as? UIWindowScene,
      let appDelegate = UIApplication.shared.delegate as? AppDelegate
    else { return }

    let window = UIWindow(windowScene: windowScene)
    self.window = window
    // react-native-blob-util still reads the window from the app delegate.
    appDelegate.window = window

    // With scenes a launch URL arrives in connectionOptions instead of launchOptions,
    // but Linking.getInitialURL() reads the React Native launch options.
    var launchOptions = appDelegate.launchOptions ?? [:]
    if let url = connectionOptions.urlContexts.first?.url {
      launchOptions[.url] = url
    }

    appDelegate.reactNativeFactory?.startReactNative(
      withModuleName: "VocablyPro",
      in: window,
      launchOptions: launchOptions
    )
  }

  func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
    guard let url = URLContexts.first?.url else { return }
    RCTLinkingManager.application(UIApplication.shared, open: url, options: [:])
  }
}

class ReactNativeDelegate: ExpoReactNativeFactoryDelegate {
  override func sourceURL(for bridge: RCTBridge) -> URL? {
    self.bundleURL()
  }

  override func bundleURL() -> URL? {
#if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
#else
    Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }
}
