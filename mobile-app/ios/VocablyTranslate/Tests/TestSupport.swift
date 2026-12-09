import Foundation
@testable import VocablyTranslateCore

enum TestSupport {
  /// The real generated resources, read from the source tree
  static let resources: SharedResources = {
    let url = URL(fileURLWithPath: #filePath)
      .deletingLastPathComponent()
      .deletingLastPathComponent()
      .appendingPathComponent("Resources/resources.json")
    let data = try! Data(contentsOf: url)
    return try! JSONDecoder().decode(SharedResources.self, from: data)
  }()

  static func useResources() {
    Languages.resources = resources
  }

  /// Pins the clock to 2026-12-09T10:00:00Z
  static func pinClock() {
    AppClock.now = { Date(timeIntervalSince1970: 1_796_810_400) }
  }

  static func card(_ id: String, source: String, partOfSpeech: String = "noun", tags: [JSONValue] = []) -> JSONValue {
    .object([
      "id": .string(id),
      "created": 1,
      "data": .object([
        "language": "de",
        "source": .string(source),
        "definition": "",
        "translation": "",
        "partOfSpeech": .string(partOfSpeech),
        "tags": .array(tags),
        "interval": 0,
        "repetition": 0,
        "eFactor": 2.5,
        "dueDate": 0,
        // A field the extension knows nothing about
        "futureField": .object(["nested": true]),
      ]),
    ])
  }

  static func tag(_ id: String, title: String) -> JSONValue {
    .object(["id": .string(id), "created": 1, "data": .object(["title": .string(title)])])
  }

  static func deck(cards: [JSONValue] = [], tags: [JSONValue] = []) -> JSONValue {
    .object(["language": "de", "cards": .array(cards), "tags": .array(tags), "settings": .object([:])])
  }
}

/// An in-process HTTP server for URLSession, standing in for the Vocably API
/// the way the Jest specs use a local HTTP server.
final class FakeServer: URLProtocol, @unchecked Sendable {
  struct Request {
    var method: String
    var path: String
    var headers: [String: String]
    var body: Data
  }

  typealias Handler = (Request) -> (status: Int, body: Data)

  nonisolated(unsafe) static var handler: Handler = { _ in (404, Data()) }
  nonisolated(unsafe) static var requests: [Request] = []

  static func session() -> URLSession {
    requests = []
    let configuration = URLSessionConfiguration.ephemeral
    configuration.protocolClasses = [FakeServer.self]
    return URLSession(configuration: configuration)
  }

  override class func canInit(with request: URLRequest) -> Bool { true }
  override class func canonicalRequest(for request: URLRequest) -> URLRequest { request }

  override func startLoading() {
    var body = request.httpBody ?? Data()
    if body.isEmpty, let stream = request.httpBodyStream {
      stream.open()
      var buffer = [UInt8](repeating: 0, count: 4096)
      while stream.hasBytesAvailable {
        let count = stream.read(&buffer, maxLength: buffer.count)
        if count <= 0 { break }
        body.append(buffer, count: count)
      }
      stream.close()
    }

    let recorded = Request(
      method: request.httpMethod ?? "GET",
      path: request.url?.path ?? "",
      headers: request.allHTTPHeaderFields ?? [:],
      body: body
    )
    Self.requests.append(recorded)

    let (status, responseBody) = Self.handler(recorded)
    let response = HTTPURLResponse(
      url: request.url!,
      statusCode: status,
      httpVersion: "HTTP/1.1",
      headerFields: ["Content-Type": "application/json"]
    )!
    client?.urlProtocol(self, didReceive: response, cacheStoragePolicy: .notAllowed)
    client?.urlProtocol(self, didLoad: responseBody)
    client?.urlProtocolDidFinishLoading(self)
  }

  override func stopLoading() {}
}
