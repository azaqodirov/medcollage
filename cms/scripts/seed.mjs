// Переносит контент, уже написанный в src/i18n/locales/{ru,tj,en}.json,
// в Strapi через REST API — чтобы не перепечатывать вручную то, что уже
// готово. Идемпотентно: повторный запуск обновляет существующие записи
// по slug/типу, а не плодит дубликаты.
//
// Использование:
//   CMS_API_TOKEN=<full-access token> node scripts/seed.mjs
//   (опционально) CMS_URL=http://localhost:1337

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CMS_URL = process.env.CMS_URL || 'http://localhost:1337';
const TOKEN = process.env.CMS_API_TOKEN;

if (!TOKEN) {
  console.error('CMS_API_TOKEN не задан. Создайте API-токен (Settings → API Tokens → Full access) и передайте его через переменную окружения.');
  process.exit(1);
}

const LOCALES = ['ru', 'tj', 'en'];
const LOCALE_FILES = Object.fromEntries(
  LOCALES.map((l) => [l, JSON.parse(readFileSync(path.join(__dirname, '..', '..', 'src', 'i18n', 'locales', `${l}.json`), 'utf8'))])
);

const nowIso = () => new Date().toISOString();

async function api(pathname, { method = 'GET', body, locale } = {}) {
  const url = new URL(CMS_URL + pathname);
  if (locale) url.searchParams.set('locale', locale);

  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${TOKEN}`,
    },
    body: body ? JSON.stringify({ data: body }) : undefined,
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(`${method} ${pathname} → ${res.status}: ${JSON.stringify(json)}`);
  }

  return json.data;
}

// Находит существующий documentId по нелокализованному полю (например slug),
// используя дефолтную (ru) версию — общий documentId одинаков для всех локалей.
async function findDocumentId(collection, filterField, filterValue) {
  const url = new URL(`${CMS_URL}/api/${collection}`);
  url.searchParams.set(`filters[${filterField}][$eq]`, filterValue);
  url.searchParams.set('locale', 'ru');
  url.searchParams.set('publicationState', 'preview');

  const res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}` } });
  const json = await res.json();
  return json.data?.[0]?.documentId ?? null;
}

// Создаёт документ в локали ru (если ещё не существует), затем
// докатывает данные en/tj через update с ?locale=xx (создаёт локализацию).
async function upsertLocalized(collection, filterField, filterValue, dataByLocale) {
  let documentId = await findDocumentId(collection, filterField, filterValue);

  if (!documentId) {
    const created = await api(`/api/${collection}`, {
      method: 'POST',
      locale: 'ru',
      body: { ...dataByLocale.ru, publishedAt: nowIso() },
    });
    documentId = created.documentId;
    console.log(`  + создано (ru): ${filterValue}`);
  } else {
    await api(`/api/${collection}/${documentId}`, {
      method: 'PUT',
      locale: 'ru',
      body: { ...dataByLocale.ru, publishedAt: nowIso() },
    });
    console.log(`  ~ обновлено (ru): ${filterValue}`);
  }

  for (const locale of ['tj', 'en']) {
    await api(`/api/${collection}/${documentId}`, {
      method: 'PUT',
      locale,
      body: { ...dataByLocale[locale], publishedAt: nowIso() },
    });
    console.log(`  ~ обновлено (${locale}): ${filterValue}`);
  }

  return documentId;
}

async function upsertSingleType(uid, dataByLocale) {
  for (const locale of LOCALES) {
    await api(`/api/${uid}`, {
      method: 'PUT',
      locale,
      body: { ...dataByLocale[locale], publishedAt: nowIso() },
    });
    console.log(`  ~ ${uid} (${locale}) обновлён`);
  }
}

async function seedSpecialties() {
  console.log('\n== Специальности ==');
  const ruItems = LOCALE_FILES.ru.specialties.items;

  for (let i = 0; i < ruItems.length; i++) {
    const slug = ruItems[i].slug;
    const dataByLocale = {};
    for (const locale of LOCALES) {
      const item = LOCALE_FILES[locale].specialties.items[i];
      dataByLocale[locale] = {
        title: item.title,
        titleTj: item.titleTj,
        slug: item.slug,
        short: item.short,
        description: item.description,
        skills: item.skills,
        duration: Number(item.duration),
        qualification: item.qualification,
        order: i,
      };
    }
    await upsertLocalized('specialties', 'slug', slug, dataByLocale);
  }
}

async function seedNews() {
  console.log('\n== Новости ==');
  const ruItems = LOCALE_FILES.ru.news.items;

  for (let i = 0; i < ruItems.length; i++) {
    const slug = ruItems[i].slug;
    const dataByLocale = {};
    for (const locale of LOCALES) {
      const item = LOCALE_FILES[locale].news.items[i];
      dataByLocale[locale] = {
        title: item.title,
        slug: item.slug,
        date: item.date,
        category: item.category,
        excerpt: item.excerpt,
        content: item.content,
      };
    }
    await upsertLocalized('news-articles', 'slug', slug, dataByLocale);
  }
}

// Порядок соответствует departments.items в src/i18n/locales/*.json.
const DEPARTMENT_SLUGS = [
  'theoretical-disciplines',
  'clinical-disciplines',
  'nursing',
  'dentistry-department',
  'public-health',
  'humanities-sciences',
];

async function seedDepartments() {
  console.log('\n== Кафедры ==');
  const ruItems = LOCALE_FILES.ru.departments.items;

  for (let i = 0; i < ruItems.length; i++) {
    const slug = DEPARTMENT_SLUGS[i] ?? `department-${i}`;
    const dataByLocale = {};
    for (const locale of LOCALES) {
      const item = LOCALE_FILES[locale].departments.items[i];
      dataByLocale[locale] = { title: item.title, text: item.text, order: i, slug };
    }
    // Ищем существующую запись по order (у кафедр до недавнего времени не было slug).
    await upsertLocalized('departments', 'order', i, dataByLocale);
  }
}

async function seedTeamMembers() {
  console.log('\n== Совет директоров ==');
  const ruItems = LOCALE_FILES.ru.administration.members;

  for (let i = 0; i < ruItems.length; i++) {
    const dataByLocale = {};
    for (const locale of LOCALES) {
      const item = LOCALE_FILES[locale].administration.members[i];
      dataByLocale[locale] = { name: item.name, role: item.role, order: i };
    }
    await upsertLocalized('team-members', 'order', i, dataByLocale);
  }
}

async function seedSiteSettings() {
  console.log('\n== Настройки сайта ==');
  const dataByLocale = {};
  for (const locale of LOCALES) {
    const m = LOCALE_FILES[locale].meta;
    dataByLocale[locale] = {
      siteName: m.siteName,
      siteNameFull: m.siteNameFull,
      orgFull: m.orgFull,
      ministry: m.ministry,
      founded: m.founded,
      director: m.director,
      directorTitle: m.directorTitle,
      address: m.address,
      phone: m.phone,
      email: m.email,
      workingHours: LOCALE_FILES[locale].topbar.workingHours,
      social: { facebook: '', instagram: '', telegram: '', youtube: '' },
    };
  }
  await upsertSingleType('site-setting', dataByLocale);
}

async function seedHomePageContent() {
  console.log('\n== Главная страница ==');
  const dataByLocale = {};
  for (const locale of LOCALES) {
    const h = LOCALE_FILES[locale].home;
    dataByLocale[locale] = {
      heroEyebrow: h.hero.eyebrow,
      heroTitle: h.hero.title,
      heroSubtitle: h.hero.subtitle,
      aboutEyebrow: h.about.eyebrow,
      aboutTitle: h.about.title,
      aboutText1: h.about.text1,
      aboutText2: h.about.text2,
      aboutBadge: h.about.badge,
      aboutPoints: [{ text: h.about.point1 }, { text: h.about.point2 }, { text: h.about.point3 }],
      lifeEyebrow: h.life.eyebrow,
      lifeTitle: h.life.title,
      lifeText: h.life.text,
      admissionsTitle: h.admissions.title,
      admissionsText: h.admissions.text,
      admissionsCta: h.admissions.cta,
      admissionsCount: h.admissions.count,
      admissionsCountLabel: h.admissions.countLabel,
      quoteEyebrow: h.quote.eyebrow,
      quoteText: h.quote.text,
      quoteName: h.quote.name,
      quoteRole: h.quote.role,
      partnersTitle: h.partners.title,
      partnersText: h.partners.text,
      ctaTitle: h.cta.title,
      ctaText: h.cta.text,
      ctaPrimary: h.cta.primary,
      ctaSecondary: h.cta.secondary,
    };
  }
  await upsertSingleType('home-page-content', dataByLocale);
}

async function seedAboutPageContent() {
  console.log('\n== Страница «О колледже» ==');
  const dataByLocale = {};
  for (const locale of LOCALES) {
    const a = LOCALE_FILES[locale].about;
    dataByLocale[locale] = {
      historyEyebrow: a.history.eyebrow,
      historyTitle: a.history.title,
      historyP1: a.history.p1,
      historyP2: a.history.p2,
      historyP3: a.history.p3,
      milestones: [1, 2, 3, 4].map((n) => ({
        year: a.history[`milestone${n}Year`],
        text: a.history[`milestone${n}Text`],
      })),
      missionEyebrow: a.mission.eyebrow,
      missionTitle: a.mission.title,
      missionText: a.mission.text,
      values: [1, 2, 3, 4].map((n) => ({
        title: a.mission[`value${n}Title`],
        text: a.mission[`value${n}Text`],
      })),
      leadershipEyebrow: a.leadership.eyebrow,
      leadershipTitle: a.leadership.title,
      leadershipText: a.leadership.text,
      directorBio: a.leadership.directorBio,
      accreditationTitle: a.accreditation.title,
      accreditationText: a.accreditation.text,
    };
  }
  await upsertSingleType('about-page-content', dataByLocale);
}

async function main() {
  await seedSpecialties();
  await seedNews();
  await seedDepartments();
  await seedTeamMembers();
  await seedSiteSettings();
  await seedHomePageContent();
  await seedAboutPageContent();
  console.log('\nГотово. Галерея не заполнена — реальных фото пока нет, загрузите через админку.');
}

main().catch((err) => {
  console.error('\nОшибка сидирования:', err.message);
  process.exit(1);
});
