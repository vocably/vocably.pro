// IANA time zones used in Mainland China. Hong Kong, Macau and Taiwan are
// deliberately left out: Google services are reachable there.
const mainlandChinaTimeZones = new Set([
  'Asia/Shanghai',
  'Asia/Chongqing',
  'Asia/Chungking',
  'Asia/Harbin',
  'Asia/Urumqi',
  'Asia/Kashgar',
  'PRC',
]);

export const isMainlandChinaTimeZone = (timeZone: string): boolean =>
  mainlandChinaTimeZones.has(timeZone);
