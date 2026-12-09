import { createMMKV } from 'react-native-mmkv';

// Multi-process: the iOS translation extension (ios/VocablyTranslate) opens
// the same instance from the App Group container while the app is running.
export const mmkvStorage = createMMKV({
  id: 'vocably',
  mode: 'multi-process',
});
