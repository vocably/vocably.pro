import XCTest
@testable import VocablyTranslateCore

@MainActor
final class SoundPlayerTests: XCTestCase {
  override func setUp() {
    TestSupport.useResources()
  }

  private func makePlayer() -> SoundPlayer {
    SoundPlayer(api: VocablyAPI(publicBaseUrl: "https://public.test", baseUrl: "https://api.test", session: FakeServer.session()))
  }

  private func waitUntil(_ condition: () -> Bool) async {
    for _ in 0..<200 where !condition() {
      try? await Task.sleep(for: .milliseconds(10))
    }
  }

  func testTTSLanguagesComeFromTheModel() {
    XCTAssertTrue(Languages.isTTSLanguage("de"))
    XCTAssertTrue(Languages.isTTSLanguage("zh-TW"))
    XCTAssertFalse(Languages.isTTSLanguage("am"))
  }

  func testRequestsTheTTSEndpointAndShowsTheErrorWhenTheAudioIsInvalid() async {
    FakeServer.handler = { _ in (200, Data(#"{"audioContent":"bm90IGFuIG1wMw=="}"#.utf8)) }
    let player = makePlayer()

    player.toggle("Haus", language: "de")
    XCTAssertTrue(player.isPlaying("Haus", language: "de"))

    await waitUntil { player.hasFailed("Haus", language: "de") }
    XCTAssertTrue(player.hasFailed("Haus", language: "de"))
    XCTAssertNil(player.playing)

    XCTAssertEqual(FakeServer.requests.map(\.method), ["POST"])
    XCTAssertEqual(FakeServer.requests.map(\.path), ["/tts"])
    XCTAssertNil(FakeServer.requests.first?.headers["Authorization"])
    let body = JSONValue.parse(data: FakeServer.requests.first?.body ?? Data())
    XCTAssertEqual(body?["text"], "Haus")
    XCTAssertEqual(body?["language"], "de")
  }

  func testShowsTheErrorWhenTheRequestFails() async {
    FakeServer.handler = { _ in (500, Data()) }
    let player = makePlayer()

    player.play("Haus", language: "de")
    await waitUntil { player.hasFailed("Haus", language: "de") }
    XCTAssertTrue(player.hasFailed("Haus", language: "de"))
  }

  func testTogglingWhileLoadingStops() {
    FakeServer.handler = { _ in (500, Data()) }
    let player = makePlayer()

    player.toggle("Haus", language: "de")
    player.toggle("Haus", language: "de")
    XCTAssertNil(player.playing)
    XCTAssertFalse(player.hasFailed("Haus", language: "de"))
  }
}
