import Foundation

enum AuthTokenError: Error, Equatable {
  /// No session, or Cognito refused the refresh token. The user has to sign in
  /// in the app.
  case loggedOut
  /// The refresh request failed for another reason (e.g. no network)
  case refreshFailed
}

/// Reads the Cognito tokens Amplify stores in the shared `auth` MMKV key
/// (mobile-app/src/auth/AuthStorage.ts) and refreshes them the way Amplify
/// does (`refreshAuthTokens` in @aws-amplify/auth), writing the result back so
/// the app picks it up.
///
/// Amplify's key layout (`TokenStore` in @aws-amplify/auth):
///   CognitoIdentityServiceProvider.<clientId>.LastAuthUser
///   CognitoIdentityServiceProvider.<clientId>.<username>.{idToken,accessToken,refreshToken,clockDrift,deviceKey}
actor AuthTokenProvider {
  private let storage: KeyValueStorage
  private let clientId: String
  private let region: String
  private let session: URLSession
  private var refreshTask: Task<String, Error>?

  /// Refresh when the token expires within this many seconds
  static let expiryLeeway: TimeInterval = 5 * 60

  init(storage: KeyValueStorage, clientId: String, region: String, session: URLSession = .shared) {
    self.storage = storage
    self.clientId = clientId
    self.region = region
    self.session = session
  }

  private var prefix: String { "CognitoIdentityServiceProvider.\(clientId)" }

  private func loadCollection() -> [String: String] {
    guard let raw = storage.string(forKey: StorageKeys.auth),
          let data = raw.data(using: .utf8),
          let collection = try? JSONDecoder().decode([String: String].self, from: data)
    else {
      return [:]
    }
    return collection
  }

  private func keys(in collection: [String: String]) -> (idToken: String, accessToken: String, refreshToken: String, clockDrift: String, deviceKey: String) {
    let username = collection["\(prefix).LastAuthUser"] ?? "username"
    let base = "\(prefix).\(username)"
    return ("\(base).idToken", "\(base).accessToken", "\(base).refreshToken", "\(base).clockDrift", "\(base).deviceKey")
  }

  /// A valid ID token, refreshed when needed. The API authorizer expects the
  /// ID token (`session.tokens.idToken` in mobile-app/src/App.tsx).
  func idToken(forceRefresh: Bool = false) async throws -> String {
    let collection = loadCollection()
    let keys = keys(in: collection)

    if !forceRefresh,
       let idToken = collection[keys.idToken],
       let expiry = JWT.expiry(of: idToken),
       expiry.timeIntervalSince(AppClock.now()) > Self.expiryLeeway
    {
      return idToken
    }

    if let refreshTask {
      return try await refreshTask.value
    }

    let task = Task { try await refresh() }
    refreshTask = task
    defer { refreshTask = nil }
    return try await task.value
  }

  private func refresh() async throws -> String {
    // Re-read: the app may have refreshed the tokens in the meantime
    let collection = loadCollection()
    let keys = keys(in: collection)

    guard let refreshToken = collection[keys.refreshToken], !refreshToken.isEmpty else {
      throw AuthTokenError.loggedOut
    }

    var request = URLRequest(url: URL(string: "https://cognito-idp.\(region).amazonaws.com/")!)
    request.httpMethod = "POST"
    request.setValue("application/x-amz-json-1.1", forHTTPHeaderField: "Content-Type")
    request.setValue("AWSCognitoIdentityProviderService.GetTokensFromRefreshToken", forHTTPHeaderField: "X-Amz-Target")
    request.setValue("no-store", forHTTPHeaderField: "Cache-Control")

    var body: [String: String] = ["ClientId": clientId, "RefreshToken": refreshToken]
    if let deviceKey = collection[keys.deviceKey] {
      body["DeviceKey"] = deviceKey
    }
    request.httpBody = try JSONEncoder().encode(body)

    let data: Data
    let response: URLResponse
    do {
      (data, response) = try await session.data(for: request)
    } catch {
      throw AuthTokenError.refreshFailed
    }

    let status = (response as? HTTPURLResponse)?.statusCode ?? 0
    let json = JSONValue.parse(data: data)

    guard status == 200 else {
      let type = json?["__type"]?.stringValue ?? ""
      if type.hasSuffix("NotAuthorizedException") || type.hasSuffix("RefreshTokenReuseException") {
        throw AuthTokenError.loggedOut
      }
      throw AuthTokenError.refreshFailed
    }

    guard let result = json?["AuthenticationResult"],
          let accessToken = result["AccessToken"]?.stringValue,
          let idToken = result["IdToken"]?.stringValue
    else {
      throw AuthTokenError.refreshFailed
    }

    // Read-modify-write against the latest stored value
    var latest = loadCollection()
    let latestKeys = self.keys(in: latest)
    latest[latestKeys.accessToken] = accessToken
    latest[latestKeys.idToken] = idToken
    if let newRefreshToken = result["RefreshToken"]?.stringValue {
      latest[latestKeys.refreshToken] = newRefreshToken
    }
    if let iat = JWT.issuedAt(of: accessToken) {
      latest[latestKeys.clockDrift] = String(Int64(iat.timeIntervalSince1970 * 1000) - AppClock.nowMs())
    }
    if let encoded = try? JSONEncoder().encode(latest) {
      storage.set(String(decoding: encoded, as: UTF8.self), forKey: StorageKeys.auth)
    }

    return idToken
  }
}

enum JWT {
  static func payload(of token: String) -> JSONValue? {
    let parts = token.split(separator: ".")
    guard parts.count >= 2 else { return nil }
    var base64 = String(parts[1])
      .replacingOccurrences(of: "-", with: "+")
      .replacingOccurrences(of: "_", with: "/")
    while base64.count % 4 != 0 {
      base64 += "="
    }
    guard let data = Data(base64Encoded: base64) else { return nil }
    return JSONValue.parse(data: data)
  }

  static func expiry(of token: String) -> Date? {
    payload(of: token)?["exp"]?.numberValue.map { Date(timeIntervalSince1970: $0) }
  }

  static func issuedAt(of token: String) -> Date? {
    payload(of: token)?["iat"]?.numberValue.map { Date(timeIntervalSince1970: $0) }
  }
}
