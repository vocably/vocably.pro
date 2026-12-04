import { isMainlandChinaTimeZone } from './isMainlandChinaTimeZone';

describe('isMainlandChinaTimeZone', () => {
  it('detects Mainland China time zones', () => {
    expect(isMainlandChinaTimeZone('Asia/Shanghai')).toBe(true);
    expect(isMainlandChinaTimeZone('Asia/Urumqi')).toBe(true);
    expect(isMainlandChinaTimeZone('PRC')).toBe(true);
  });

  it('ignores Hong Kong, Macau, Taiwan and the rest of the world', () => {
    expect(isMainlandChinaTimeZone('Asia/Hong_Kong')).toBe(false);
    expect(isMainlandChinaTimeZone('Asia/Macau')).toBe(false);
    expect(isMainlandChinaTimeZone('Asia/Taipei')).toBe(false);
    expect(isMainlandChinaTimeZone('Europe/Kyiv')).toBe(false);
    expect(isMainlandChinaTimeZone('')).toBe(false);
  });
});
