import { ApiCacheStorage } from '@vocably/api';
import { createMMKV } from 'react-native-mmkv';

// A separate instance from `mmkvStorage`: cached decks can be large, and the
// shared multi-process instance is opened by the iOS translation extension too.
const mmkv = createMMKV({
  id: 'vocably-api-cache',
});

export const apiCacheStorage: ApiCacheStorage = {
  getItem: async (key) => mmkv.getString(key),
  setItem: async (key, value) => {
    mmkv.set(key, value);
  },
  removeItem: async (key) => {
    mmkv.remove(key);
  },
};
