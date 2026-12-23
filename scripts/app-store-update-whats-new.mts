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
    '- Every card now comes with related words. They help you understand the meaning better and remember the card for longer.',
    "- You can now adjust a card's progress manually. Open the card for editing and choose to see it again in 10, 30, 60 or 90 days.",
    '- You can now learn Latin with Vocably.',
  ].join('\n'),
  ru: [
    '- Теперь у каждой карточки есть связанные слова. Они помогают лучше понять значение и надолго запомнить карточку.',
    '- Прогресс карточки теперь можно менять вручную. Откройте карточку для редактирования и выберите, через сколько дней показать её снова: 10, 30, 60 или 90.',
    '- С Vocably теперь можно учить латинский язык.',
  ].join('\n'),
  uk: [
    '- Тепер кожна картка має пов’язані слова. Вони допомагають краще зрозуміти значення й надовго запам’ятати картку.',
    '- Прогрес картки тепер можна змінювати вручну. Відкрийте картку для редагування й виберіть, через скільки днів показати її знову: 10, 30, 60 чи 90.',
    '- З Vocably тепер можна вчити латинську мову.',
  ].join('\n'),
  es: [
    '- Ahora cada tarjeta incluye palabras relacionadas. Te ayudan a entender mejor el significado y a recordar la tarjeta por más tiempo.',
    '- Ahora puedes ajustar manualmente el progreso de una tarjeta. Abre la tarjeta para editarla y elige si quieres volver a verla en 10, 30, 60 o 90 días.',
    '- Ahora puedes aprender latín con Vocably.',
  ].join('\n'),
  pt: [
    '- Agora cada flashcard vem com palavras relacionadas. Elas ajudam você a entender melhor o significado e a lembrar do flashcard por mais tempo.',
    '- Agora você pode ajustar manualmente o progresso de um flashcard. Abra o flashcard para edição e escolha se quer vê-lo de novo em 10, 30, 60 ou 90 dias.',
    '- Agora você pode aprender latim com o Vocably.',
  ].join('\n'),
  tr: [
    '- Artık her kartta ilgili kelimeler var. Anlamı daha iyi kavramanıza ve kartı daha uzun süre hatırlamanıza yardımcı olurlar.',
    '- Artık bir kartın ilerlemesini elle ayarlayabilirsiniz. Kartı düzenlemek için açın ve 10, 30, 60 veya 90 gün sonra yeniden gösterilmesini seçin.',
    '- Artık Vocably ile Latince öğrenebilirsiniz.',
  ].join('\n'),
  vi: [
    '- Giờ đây mỗi thẻ đều có các từ liên quan. Chúng giúp bạn hiểu nghĩa rõ hơn và ghi nhớ thẻ lâu hơn.',
    '- Giờ đây bạn có thể tự điều chỉnh tiến trình học của từng thẻ. Mở thẻ để chỉnh sửa và chọn xem lại thẻ sau 10, 30, 60 hoặc 90 ngày.',
    '- Giờ đây bạn có thể học tiếng Latinh với Vocably.',
  ].join('\n'),
  zh: [
    '- 现在每张单词卡都附有相关词语，帮助你更好地理解词义，把单词卡记得更牢。',
    '- 现在可以手动调整单词卡的学习进度。打开单词卡的编辑页面，选择在 10、30、60 或 90 天后再次显示。',
    '- 现在可以用 Vocably 学习拉丁语。',
  ].join('\n'),
  'zh-TW': [
    '- 現在每張單字卡都附有相關字詞，幫助你更深入理解字義，把單字卡記得更牢。',
    '- 現在可以手動調整單字卡的學習進度。開啟單字卡的編輯畫面，選擇在 10、30、60 或 90 天後再次顯示。',
    '- 現在可以用 Vocably 學習拉丁文。',
  ].join('\n'),
  pl: [
    '- Każda fiszka ma teraz powiązane słowa. Pomagają lepiej zrozumieć znaczenie i na dłużej zapamiętać fiszkę.',
    '- Postęp nauki fiszki można teraz zmieniać ręcznie. Otwórz fiszkę do edycji i wybierz, za ile dni ma pojawić się ponownie: 10, 30, 60 lub 90.',
    '- Z Vocably możesz teraz uczyć się łaciny.',
  ].join('\n'),
  sk: [
    '- Každá kartička teraz obsahuje súvisiace slová. Pomôžu vám lepšie pochopiť význam a dlhšie si kartičku zapamätať.',
    '- Pokrok kartičky teraz môžete upraviť ručne. Otvorte kartičku na úpravu a vyberte, o koľko dní sa má znova zobraziť: 10, 30, 60 alebo 90.',
    '- S Vocably sa teraz môžete učiť latinčinu.',
  ].join('\n'),
  cs: [
    '- Každá kartička nyní obsahuje související slova. Pomohou vám lépe pochopit význam a déle si kartičku zapamatovat.',
    '- Pokrok kartičky nyní můžete upravit ručně. Otevřete kartičku k úpravě a vyberte, za kolik dní se má znovu zobrazit: 10, 30, 60 nebo 90.',
    '- S Vocably se nyní můžete učit latinu.',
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
