#!/usr/bin/env -S npx vite-node

// Updates the localized "What's New" of the iOS app.
//
//   ./scripts/app-store-update-whats-new.mts [--dry-run]
//
// For every interface language in `whatsNew` it sets "What's New" on the
// editable App Store version. Only the localizations that differ from App
// Store Connect are sent.
//
// Needs an App Store Connect API key with the App Manager or Admin role:
// APP_STORE_CONNECT_API_KEY_KEY_ID, APP_STORE_CONNECT_API_KEY_ISSUER_ID and
// APP_STORE_CONNECT_API_KEY_KEY (the .p8 contents, base64 or PEM), read from
// the environment, scripts/.env.local or scripts/.env.

import { sign } from 'node:crypto';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const scriptsDir = dirname(fileURLToPath(import.meta.url));

// dotenv never overwrites a variable that is already set, so the environment
// wins over .env.local, which wins over .env.
dotenv.config({ path: `${scriptsDir}/.env.local`, quiet: true });
dotenv.config({ path: `${scriptsDir}/.env`, quiet: true });

// Max 4000 characters, outro included. Ignored by Apple for the very first
// version.
const whatsNew: Record<string, string> = {
  en: [
    'Vocably can now be your default translation app on iOS. Select any text on your screen, translate it with Vocably and turn it into high-quality flashcards right away.',
  ].join('\n'),
  ru: [
    'Vocably теперь можно сделать приложением для перевода по умолчанию в iOS. Выделите любой текст на экране, переведите его с Vocably и сразу превратите в качественные карточки.',
  ].join('\n'),
  uk: [
    'Vocably тепер можна зробити застосунком для перекладу за замовчуванням в iOS. Виділіть будь-який текст на екрані, перекладіть його з Vocably й одразу перетворіть на якісні картки.',
  ].join('\n'),
  es: [
    'Ahora Vocably puede ser tu app de traducción predeterminada en iOS. Selecciona cualquier texto en la pantalla, tradúcelo con Vocably y conviértelo al instante en tarjetas de alta calidad.',
  ].join('\n'),
  pt: [
    'Agora o Vocably pode ser seu app de tradução padrão no iOS. Selecione qualquer texto na tela, traduza com o Vocably e transforme-o na hora em flashcards de alta qualidade.',
  ].join('\n'),
  tr: [
    "Vocably artık iOS'ta varsayılan çeviri uygulamanız olabilir. Ekrandaki herhangi bir metni seçin, Vocably ile çevirin ve anında kaliteli kartlara dönüştürün.",
  ].join('\n'),
  vi: [
    'Giờ đây Vocably có thể trở thành ứng dụng dịch mặc định trên iOS của bạn. Chọn bất kỳ đoạn văn bản nào trên màn hình, dịch bằng Vocably và biến nó ngay thành những thẻ ghi nhớ chất lượng cao.',
  ].join('\n'),
  zh: [
    '现在可以将 Vocably 设为 iOS 的默认翻译应用。选中屏幕上的任意文字，用 Vocably 翻译，并立即制作成高质量的单词卡。',
  ].join('\n'),
  'zh-TW': [
    '現在可以將 Vocably 設為 iOS 的預設翻譯 App。選取螢幕上的任何文字，用 Vocably 翻譯，並立即製作成高品質的單字卡。',
  ].join('\n'),
  pl: [
    'Vocably może teraz być Twoją domyślną aplikacją do tłumaczenia w iOS. Zaznacz dowolny tekst na ekranie, przetłumacz go w Vocably i od razu zamień w wysokiej jakości fiszki.',
  ].join('\n'),
  sk: [
    'Vocably si teraz môžete nastaviť ako predvolenú aplikáciu na preklad v iOS. Označte ľubovoľný text na obrazovke, preložte ho pomocou Vocably a hneď z neho vytvorte kvalitné kartičky.',
  ].join('\n'),
  cs: [
    'Vocably si nyní můžete nastavit jako výchozí aplikaci pro překlad v iOS. Označte libovolný text na obrazovce, přeložte ho pomocí Vocably a hned z něj vytvořte kvalitní kartičky.',
  ].join('\n'),
};

// Appended to every "What's New".
const whatsNewOutro: Record<string, string> = {
  en: 'Vocably is improving, folks!',
  ru: 'Vocably становится лучше, друзья!',
  uk: 'Vocably стає кращим, друзі!',
  es: '¡Vocably sigue mejorando, amigos!',
  pt: 'O Vocably está melhorando, pessoal!',
  tr: 'Vocably gelişiyor, arkadaşlar!',
  vi: 'Vocably đang ngày càng tốt hơn, các bạn ơi!',
  zh: 'Vocably 越来越好啦，朋友们！',
  'zh-TW': 'Vocably 越來越好囉，朋友們！',
  pl: 'Vocably jest coraz lepsze, przyjaciele!',
  sk: 'Vocably sa zlepšuje, priatelia!',
  cs: 'Vocably se zlepšuje, přátelé!',
};

for (const language of Object.keys(whatsNew)) {
  whatsNew[language] = [whatsNew[language], whatsNewOutro[language]]
    .filter(Boolean)
    .join('\n\n');
}

// Interface language → App Store localizations it is written to.
const localeMap: Record<string, string[]> = {
  en: ['en-US'],
  ru: ['ru'],
  uk: ['uk'],
  es: ['es-ES'],
  pt: ['pt-BR'],
  tr: ['tr'],
  vi: ['vi'],
  zh: ['zh-Hans'],
  'zh-TW': ['zh-Hant'],
  pl: ['pl'],
  sk: ['sk'],
  cs: ['cs'],
};

const limit = 4000;

// App Store version states whose metadata can still be edited.
const editableVersionStates = [
  'PREPARE_FOR_SUBMISSION',
  'DEVELOPER_REJECTED',
  'REJECTED',
  'METADATA_REJECTED',
  'INVALID_BINARY',
];

const dryRun = process.argv.includes('--dry-run');

const problems = Object.entries(whatsNew).flatMap(([language, text]) => [
  ...(localeMap[language] ? [] : [`${language}: no App Store locale`]),
  ...(whatsNewOutro[language] ? [] : [`${language}: no What's New outro`]),
  ...(text.length > limit
    ? [`${language} is ${text.length} characters, max ${limit}`]
    : []),
]);

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const requireEnv = (name: string) => {
  const value = process.env[name];
  if (!value) {
    console.error(`${name} is not set.`);
    process.exit(1);
  }
  return value;
};

const keyId = requireEnv('APP_STORE_CONNECT_API_KEY_KEY_ID');
const issuerId = requireEnv('APP_STORE_CONNECT_API_KEY_ISSUER_ID');
const rawKey = requireEnv('APP_STORE_CONNECT_API_KEY_KEY');
const privateKey = rawKey.includes('BEGIN PRIVATE KEY')
  ? rawKey.replace(/\\n/g, '\n')
  : Buffer.from(rawKey, 'base64').toString('utf8');
const bundleId = 'pro.vocably.app';

let token: { value: string; expiresAt: number } | undefined;

const getToken = () => {
  const now = Math.floor(Date.now() / 1000);
  if (token && token.expiresAt - 60 > now) return token.value;

  const encode = (value: object) =>
    Buffer.from(JSON.stringify(value)).toString('base64url');
  const expiresAt = now + 15 * 60;
  const unsigned = `${encode({ alg: 'ES256', kid: keyId, typ: 'JWT' })}.${encode(
    { iss: issuerId, iat: now, exp: expiresAt, aud: 'appstoreconnect-v1' }
  )}`;
  const signature = sign('sha256', new TextEncoder().encode(unsigned), {
    key: privateKey,
    dsaEncoding: 'ieee-p1363',
  }).toString('base64url');

  token = { value: `${unsigned}.${signature}`, expiresAt };
  return token.value;
};

type Resource = {
  id: string;
  type: string;
  attributes: Record<string, any>;
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const api = async <T = any,>(
  method: string,
  path: string,
  body?: object,
  attempt = 1
): Promise<T> => {
  const response = await fetch(`https://api.appstoreconnect.apple.com${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${getToken()}`,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  // App Store Connect answers with an occasional 500 that goes away on retry.
  if (response.status >= 500 && attempt < 5) {
    await sleep(attempt * 2000);
    return api(method, path, body, attempt + 1);
  }

  if (response.status === 403 && method !== 'GET') {
    throw new Error(
      `${method} ${path} is forbidden. The API key ${keyId} can't edit App Store metadata; use a key with the App Manager or Admin role.`
    );
  }

  if (!response.ok) {
    throw new Error(
      `${method} ${path} failed: ${response.status} ${await response.text()}`
    );
  }

  return response.status === 204 ? (undefined as T) : response.json();
};

const preview = (value: string) => {
  const line = value.replace(/\n/g, ' ⏎ ');
  return line.length > 80 ? `${line.slice(0, 77)}...` : line;
};

const { data: apps } = await api<{ data: Resource[] }>(
  'GET',
  `/v1/apps?filter[bundleId]=${encodeURIComponent(bundleId)}`
);
const app = apps.find((a) => a.attributes.bundleId === bundleId);
if (!app) throw new Error(`App ${bundleId} not found.`);

const { data: versions } = await api<{ data: Resource[] }>(
  'GET',
  `/v1/apps/${app.id}/appStoreVersions?filter[platform]=IOS&filter[appStoreState]=${editableVersionStates.join(
    ','
  )}`
);
const version = versions[0];
if (!version) {
  throw new Error(
    'There is no editable iOS App Store version. Create one in App Store Connect first.'
  );
}
console.log(
  `${app.attributes.name} ${version.attributes.versionString} (${version.attributes.appStoreState})`
);

const { data: versionLocalizations } = await api<{ data: Resource[] }>(
  'GET',
  `/v1/appStoreVersions/${version.id}/appStoreVersionLocalizations?limit=200`
);

for (const [language, text] of Object.entries(whatsNew)) {
  for (const locale of localeMap[language]) {
    const existing = versionLocalizations.find(
      (l) => l.attributes.locale === locale
    );

    if ((existing?.attributes.whatsNew ?? '') === text) {
      console.log(`${locale}: up to date`);
      continue;
    }

    console.log(`${locale}: ${existing ? 'updating' : 'creating'}`);
    console.log(`  whatsNew: ${preview(text)}`);
    if (dryRun) continue;

    if (existing) {
      await api('PATCH', `/v1/appStoreVersionLocalizations/${existing.id}`, {
        data: {
          type: 'appStoreVersionLocalizations',
          id: existing.id,
          attributes: { whatsNew: text },
        },
      });
    } else {
      await api('POST', '/v1/appStoreVersionLocalizations', {
        data: {
          type: 'appStoreVersionLocalizations',
          attributes: { locale, whatsNew: text },
          relationships: {
            appStoreVersion: {
              data: { type: 'appStoreVersions', id: version.id },
            },
          },
        },
      });
    }
  }
}

console.log(dryRun ? 'Dry run, nothing changed.' : 'Done.');
