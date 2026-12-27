import { ApiCacheStorage } from '@vocably/api';
import { createMMKV, deleteMMKV } from 'react-native-mmkv';

// The first cache may hold old decks under current ETags: the iOS builds 436-441
// got them from the system HTTP cache (see `makeFetchSessionConfiguration` in
// ios/AppDelegate.swift).
deleteMMKV('vocably-api-cache');

// A separate instance from `mmkvStorage`: cached decks can be large, and the
// shared multi-process instance is opened by the iOS translation extension too.
const mmkv = createMMKV({
  id: 'vocably-api-cache-2',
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
