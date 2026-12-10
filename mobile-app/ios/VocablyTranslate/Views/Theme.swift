import SwiftUI
import UIKit

/// Colours of the app theme, mobile-app/src/ThemeProvider.tsx
enum Theme {
  private static func dynamic(light: (CGFloat, CGFloat, CGFloat), dark: (CGFloat, CGFloat, CGFloat)) -> Color {
    Color(UIColor { traits in
      let (r, g, b) = traits.userInterfaceStyle == .dark ? dark : light
      return UIColor(red: r / 255, green: g / 255, blue: b / 255, alpha: 1)
    })
  }

  static let primary = dynamic(light: (0, 80, 255), dark: (40, 165, 255))
  /// Card source and translation
  static let secondary = dynamic(light: (0, 0, 0), dark: (255, 255, 255))
  static let background = dynamic(light: (255, 255, 255), dark: (37, 37, 37))
  static let onSurface = dynamic(light: (90, 90, 90), dark: (186, 186, 186))
  static let onBackground = dynamic(light: (90, 90, 90), dark: (186, 186, 186))
  /// `inputBg`, the search field
  static let inputBackground = Color(UIColor { traits in
    traits.userInterfaceStyle == .dark
      ? UIColor(red: 186 / 255, green: 186 / 255, blue: 186 / 255, alpha: 0.1)
      : UIColor(red: 106 / 255, green: 106 / 255, blue: 106 / 255, alpha: 0.1)
  })
  /// `elevation.level5`, the "Thinking" bubble
  static let level5 = dynamic(light: (243, 243, 243), dark: (101, 101, 101))
  /// `elevation.level1`, the header surface
  static let level1 = dynamic(light: (252, 252, 252), dark: (50, 50, 50))
  /// `elevation.level2`, surfaces inside the content
  static let level2 = dynamic(light: (245, 245, 245), dark: (62, 62, 62))
  static let error = dynamic(light: (221, 34, 34), dark: (255, 94, 94))
  static let divider = dynamic(light: (230, 230, 230), dark: (70, 70, 70))

  /// The horizontal padding of the look up content (`padding + 8` in LookUpScreen.tsx)
  static let padding: CGFloat = 24
}
