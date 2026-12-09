// swift-tools-version:5.9
// Builds the platform-independent logic of the translation extension so it can
// be tested on the Mac with `swift test` (run from this directory).
// The extension target itself is built by ios/VocablyPro.xcodeproj.
import PackageDescription

let package = Package(
  name: "VocablyTranslateCore",
  platforms: [.macOS(.v14)],
  targets: [
    .target(
      name: "VocablyTranslateCore",
      path: "Core"
    ),
    .testTarget(
      name: "VocablyTranslateCoreTests",
      dependencies: ["VocablyTranslateCore"],
      path: "Tests"
    ),
  ]
)
