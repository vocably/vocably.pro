import { createMemoryCacheStorage } from './cacheStorage';
import { configureApi } from './config';
import {
  deleteLanguageExtras,
  loadLanguageExtras,
  saveLanguageExtras,
} from './languageExtras';

let fetchMock: jest.Mock;

const respond = (
  status: number,
  body?: string,
  headers: Record<string, string> = {}
) =>
  fetchMock.mockResolvedValueOnce(
    new Response(status === 204 || status === 304 ? null : (body ?? null), {
      status,
      headers,
    })
  );

const call = (index: number) => ({
  url: fetchMock.mock.calls[index][0],
  init: fetchMock.mock.calls[index][1],
});

beforeEach(() => {
  fetchMock = jest.fn();
  global.fetch = fetchMock;
  configureApi({
    publicBaseUrl: '',
    baseUrl: 'https://api.test',
    region: '',
    cardsBucket: '',
    getJwtToken: () => Promise.resolve('token'),
    cacheStorage: createMemoryCacheStorage(),
  });
});

const extras = { cards: { c1: { extra: { sideA: 'A' } } } };

describe('loadLanguageExtras', () => {
  it('requests the language file', async () => {
    respond(200, JSON.stringify(extras), {
      'Content-Type': 'application/json',
    });

    const result = await loadLanguageExtras('zh-TW');

    expect(call(0).url).toBe(
      'https://api.test/files/language-extras-zh-TW.json'
    );
    expect(result).toEqual({ success: true, value: extras });
  });

  it('treats a missing file as empty', async () => {
    respond(204);

    expect(await loadLanguageExtras('en')).toEqual({
      success: true,
      value: { cards: {} },
    });
  });

  it('parses a body that is not served as JSON', async () => {
    respond(200, JSON.stringify(extras), {
      'Content-Type': 'binary/octet-stream',
    });

    expect(await loadLanguageExtras('en')).toEqual({
      success: true,
      value: extras,
    });
  });

  it('fails on a corrupted file', async () => {
    respond(200, '{', { 'Content-Type': 'binary/octet-stream' });

    expect((await loadLanguageExtras('en')).success).toBe(false);
  });

  it('serves the cached extras on 304', async () => {
    respond(200, JSON.stringify(extras), {
      'Content-Type': 'application/json',
      ETag: '"a"',
    });
    respond(304, undefined, { ETag: '"a"' });

    await loadLanguageExtras('en');
    const result = await loadLanguageExtras('en');

    expect(call(1).init.headers['X-If-None-Match']).toBe('"a"');
    expect(result).toEqual({ success: true, value: extras });
  });
});

describe('saveLanguageExtras', () => {
  it('puts the extras and caches them', async () => {
    respond(200, '', { ETag: '"b"' });
    respond(304, undefined, { ETag: '"b"' });

    expect(await saveLanguageExtras('en', extras)).toEqual({
      success: true,
      value: null,
    });
    expect(call(0).init.method).toBe('PUT');
    expect(JSON.parse(call(0).init.body)).toEqual(extras);

    expect(await loadLanguageExtras('en')).toEqual({
      success: true,
      value: extras,
    });
  });
});

describe('deleteLanguageExtras', () => {
  it('deletes the file and forgets the cache', async () => {
    respond(200, '', { ETag: '"b"' });
    respond(200, '');
    respond(204);

    await saveLanguageExtras('en', extras);
    expect(await deleteLanguageExtras('en')).toEqual({
      success: true,
      value: null,
    });
    expect(call(1).init.method).toBe('DELETE');

    await loadLanguageExtras('en');
    expect(call(2).init.headers['X-If-None-Match']).toBeUndefined();
  });
});
