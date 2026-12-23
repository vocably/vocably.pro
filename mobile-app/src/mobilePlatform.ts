import { Platform } from 'react-native';

export const mobilePlatform: 'ios' | 'android' =
  Platform.OS === 'ios' ? 'ios' : 'android';

export const mobileStoreName =
  Platform.OS === 'ios' ? 'App Store' : 'Google Play';
export const mobileStoreUrl =
  Platform.OS === 'ios'
    ? 'https://apps.apple.com/app/vocably-pro-language-cards/id1641258757'
    : 'https://play.google.com/store/apps/details?id=com.vocablypro';

// Choosing the system translation app arrived in iOS 18.4
export const supportsIosTranslator = (() => {
  if (Platform.OS !== 'ios') {
    return false;
  }
  const [major = 0, minor = 0] = String(Platform.Version)
    .split('.')
    .map(Number);
  return major > 18 || (major === 18 && minor >= 4);
})();
