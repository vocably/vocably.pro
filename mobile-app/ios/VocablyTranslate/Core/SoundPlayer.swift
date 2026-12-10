import AVFoundation
import Foundation
import Observation

/// Pronunciation playback, the Swift counterpart of
/// mobile-app/src/PlaySoundContainer.tsx and PlaySound.tsx.
///
/// The audio always comes from the Vocably `/tts` endpoint. One sound plays
/// at a time: playing another one stops the current one.
@MainActor
@Observable
final class SoundPlayer {
  struct Key: Hashable {
    var text: String
    var language: String
  }

  /// The sound being loaded or played
  private(set) var playing: Key?
  /// Sounds whose last play failed, shown with the error icon
  private(set) var failed: Set<Key> = []

  @ObservationIgnored private let api: VocablyAPI
  @ObservationIgnored private var task: Task<Void, Never>?
  @ObservationIgnored private var player: AVAudioPlayer?
  @ObservationIgnored private var delegate: Delegate?

  init(api: VocablyAPI) {
    self.api = api
  }

  func isPlaying(_ text: String, language: String) -> Bool {
    playing == Key(text: text, language: language)
  }

  func hasFailed(_ text: String, language: String) -> Bool {
    failed.contains(Key(text: text, language: language))
  }

  /// `isPlaying ? stop() : play()` from PlaySound.tsx
  func toggle(_ text: String, language: String) {
    if isPlaying(text, language: language) {
      stop()
    } else {
      play(text, language: language)
    }
  }

  func play(_ text: String, language: String) {
    stop()
    let key = Key(text: text, language: language)
    failed.remove(key)
    playing = key

    task = Task { [api] in
      do {
        let response = try await api.tts(TTSPayload(text: text, language: language))
        guard let audio = Data(base64Encoded: response.audioContent) else {
          throw APIError.invalidResponse("audioContent is not base64")
        }
        try Task.checkCancellation()
        try start(audio, key: key)
      } catch is CancellationError {
      } catch APIError.cancelled {
      } catch {
        guard playing == key else { return }
        Log.api.error("TTS failed: \(String(describing: error), privacy: .public)")
        playing = nil
        failed.insert(key)
      }
    }
  }

  func stop() {
    task?.cancel()
    task = nil
    player?.stop()
    player = nil
    delegate = nil
    playing = nil
  }

  private func start(_ audio: Data, key: Key) throws {
    #if os(iOS)
    try? AVAudioSession.sharedInstance().setCategory(.playback)
    try? AVAudioSession.sharedInstance().setActive(true)
    #endif

    let player = try AVAudioPlayer(data: audio)
    let delegate = Delegate { [weak self] success in
      Task { @MainActor in
        guard let self, self.playing == key else { return }
        self.player = nil
        self.delegate = nil
        self.playing = nil
        if !success {
          self.failed.insert(key)
        }
      }
    }
    player.delegate = delegate
    self.player = player
    self.delegate = delegate
    guard player.play() else {
      throw APIError.invalidResponse("the audio can't be played")
    }
  }

  private final class Delegate: NSObject, AVAudioPlayerDelegate {
    let onFinish: @Sendable (Bool) -> Void

    init(onFinish: @escaping @Sendable (Bool) -> Void) {
      self.onFinish = onFinish
    }

    func audioPlayerDidFinishPlaying(_ player: AVAudioPlayer, successfully flag: Bool) {
      onFinish(flag)
    }

    func audioPlayerDecodeErrorDidOccur(_ player: AVAudioPlayer, error: Error?) {
      onFinish(false)
    }
  }
}
