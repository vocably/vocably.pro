import Foundation

enum APIError: Error, Equatable {
  case cancelled
  case unauthorized
  case notOk(status: Int)
  case network
  case invalidResponse
}

/// Swift counterpart of the `@vocably/api` functions the extension needs.
///
/// Look ups go to the public API (no auth), the same endpoints the app calls
/// for anonymous users. Deck sync uses the authenticated API.
struct VocablyAPI {
  var publicBaseUrl: String
  var baseUrl: String
  var session: URLSession = .shared
  /// Provides the Cognito ID token; `forceRefresh` is set after a 401
  var idToken: (_ forceRefresh: Bool) async throws -> String = { _ in throw AuthTokenError.loggedOut }

  // MARK: Public API

  /// `publicAnalyze`: POST /analyze
  func analyze(_ payload: AnalyzePayload) async throws -> Analysis {
    try await decode(Analysis.self, from: publicRequest("/analyze", body: payload))
  }

  /// `publicExplain`: POST /explain
  func explain(_ payload: ExplainPayload) async throws -> Explanation {
    try await decode(Explanation.self, from: publicRequest("/explain", body: payload))
  }

  /// `publicAnalyzeUnitsOfSpeech`: POST /analyze-units-of-speech
  func analyzeUnitsOfSpeech(_ payload: BatchUnitOfSpeechAnalyzePayload) async throws -> BatchUnitOfSpeechAnalysis {
    try await decode(BatchUnitOfSpeechAnalysis.self, from: publicRequest("/analyze-units-of-speech", body: payload))
  }

  // MARK: Authenticated API (packages/api/src/languageDecks.ts)

  /// `loadLanguageDeck`: GET /languages/{language}, deserialized
  func loadLanguageDeck(_ language: String) async throws -> JSONValue {
    let data = try await authenticatedRequest("/languages/\(escape(language))", method: "GET", body: nil)
    guard !data.isEmpty, let serialized = JSONValue.parse(data: data), serialized != .null,
          serialized.objectValue != nil
    else {
      return .object([
        "language": .string(language),
        "cards": .array([]),
        "tags": .array([]),
        "settings": .object([:]),
      ])
    }
    return DeckSerializer.deserialize(serialized)
  }

  /// `saveLanguageDeck`: PUT /languages/{language}, serialized
  func saveLanguageDeck(_ deck: JSONValue) async throws {
    let language = deck["language"]?.stringValue ?? ""
    let body = Data(DeckSerializer.serialize(deck).serialized().utf8)
    _ = try await authenticatedRequest("/languages/\(escape(language))", method: "PUT", body: body)
  }

  // MARK: Plumbing

  private func escape(_ segment: String) -> String {
    segment.addingPercentEncoding(withAllowedCharacters: .urlPathAllowed) ?? segment
  }

  private func publicRequest<Body: Encodable>(_ path: String, body: Body) async throws -> Data {
    var request = URLRequest(url: URL(string: publicBaseUrl + path)!)
    request.httpMethod = "POST"
    request.httpBody = try JSONEncoder().encode(body)
    return try await perform(request)
  }

  private func authenticatedRequest(_ path: String, method: String, body: Data?) async throws -> Data {
    var request = URLRequest(url: URL(string: baseUrl + path)!)
    request.httpMethod = method
    request.httpBody = body
    request.setValue("Bearer \(try await idToken(false))", forHTTPHeaderField: "Authorization")

    do {
      return try await perform(request)
    } catch APIError.unauthorized {
      // Same as the retry in packages/api/src/restClient.ts, but with a fresh token
      request.setValue("Bearer \(try await idToken(true))", forHTTPHeaderField: "Authorization")
      return try await perform(request)
    }
  }

  /// `request` from packages/model-operations
  private func perform(_ request: URLRequest) async throws -> Data {
    var request = request
    request.setValue("application/json", forHTTPHeaderField: "Content-Type")
    request.setValue("application/json", forHTTPHeaderField: "Accept")

    let data: Data
    let response: URLResponse
    do {
      (data, response) = try await session.data(for: request)
    } catch {
      if error is CancellationError || (error as? URLError)?.code == .cancelled {
        throw APIError.cancelled
      }
      throw APIError.network
    }

    guard let http = response as? HTTPURLResponse else {
      throw APIError.invalidResponse
    }

    guard (200..<300).contains(http.statusCode) else {
      throw http.statusCode == 401 ? APIError.unauthorized : APIError.notOk(status: http.statusCode)
    }

    return data
  }

  private func decode<T: Decodable>(_ type: T.Type, from data: Data) throws -> T {
    do {
      return try JSONDecoder().decode(type, from: data)
    } catch {
      throw APIError.invalidResponse
    }
  }
}
