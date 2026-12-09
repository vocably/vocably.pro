import Foundation
import MMKVAppExtension

/// Opens the same MMKV instance the React Native app uses
/// (mobile-app/src/mmkvStorage.ts → `createMMKV({ id: 'vocably', mode: 'multi-process' })`).
///
/// react-native-mmkv stores the instance directly in the App Group container
/// root when `AppGroupIdentifier` is set in Info.plist
/// (`HybridMMKVPlatformContext.getAppGroupDirectory()`), so the extension has
/// to point MMKV at exactly that directory. Both processes open it in
/// multi-process mode, which makes MMKV lock the file and pick up the other
/// process's writes.
final class SharedMMKVStorage: KeyValueStorage {
  static let instanceId = "vocably"

  private let mmkv: MMKV

  init?(appGroupIdentifier: String) {
    guard let groupURL = FileManager.default.containerURL(
      forSecurityApplicationGroupIdentifier: appGroupIdentifier
    ) else {
      return nil
    }

    let rootPath = groupURL.path

    // The base directory mirrors react-native-mmkv's `getBaseDirectory()`; it
    // only matters for instances opened without an explicit root path.
    let documents = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask).first
    MMKV.initialize(
      rootDir: documents?.appendingPathComponent("mmkv").path,
      logLevel: .warning
    )

    guard let mmkv = MMKV(
      mmapID: Self.instanceId,
      cryptKey: nil,
      rootPath: rootPath,
      mode: .multiProcess,
      expectedCapacity: 0
    ) else {
      return nil
    }

    self.mmkv = mmkv
  }

  func string(forKey key: String) -> String? {
    mmkv.string(forKey: key)
  }

  func set(_ value: String, forKey key: String) {
    mmkv.set(value, forKey: key)
  }

  func remove(forKey key: String) {
    mmkv.removeValue(forKey: key)
  }

  func bool(forKey key: String) -> Bool? {
    mmkv.contains(key: key) ? mmkv.bool(forKey: key) : nil
  }

  func set(_ value: Bool, forKey key: String) {
    mmkv.set(value, forKey: key)
  }
}
