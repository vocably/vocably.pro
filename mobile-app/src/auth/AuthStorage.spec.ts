import * as asyncAppStorage from '../asyncAppStorage';
import { AuthStorage } from './AuthStorage';

beforeEach(async () => {
  await asyncAppStorage.clearAll();
});

describe('AuthStorage', () => {
  it('stores Amplify keys in a single storage item', async () => {
    const storage = new AuthStorage();
    await storage.setItem('a', '1');
    await storage.setItem('b', '2');
    await storage.removeItem('a');

    expect(await storage.getItem('a')).toBeNull();
    expect(await storage.getItem('b')).toBe('2');
    expect(JSON.parse((await asyncAppStorage.getItem('auth'))!)).toEqual({
      b: '2',
    });
  });

  it('sees the tokens the iOS translation extension refreshed', async () => {
    const storage = new AuthStorage();
    await storage.setItem('idToken', 'old');
    await storage.setItem('refreshToken', 'refresh');

    // The extension writes the whole collection (AuthTokenProvider.swift)
    await asyncAppStorage.setItem(
      'auth',
      JSON.stringify({ idToken: 'new', refreshToken: 'rotated' })
    );

    expect(await storage.getItem('idToken')).toBe('new');

    // A later write by the app keeps the extension's tokens
    await storage.setItem('clockDrift', '0');
    expect(JSON.parse((await asyncAppStorage.getItem('auth'))!)).toEqual({
      idToken: 'new',
      refreshToken: 'rotated',
      clockDrift: '0',
    });
  });

  it('clears everything', async () => {
    const storage = new AuthStorage();
    await storage.setItem('a', '1');
    await storage.clear();
    expect(await storage.getItem('a')).toBeNull();
  });
});
