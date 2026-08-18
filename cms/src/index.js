'use strict';

const LOCALES = [
  { code: 'ru', name: 'Русский (ru)' },
  { code: 'tj', name: 'Тоҷикӣ (tj)' },
  { code: 'en', name: 'English (en)' },
];

// Коллекции и синглтоны, которые сайт читает публично (без авторизации).
// Для collectionType по умолчанию открываем find+findOne, для singleType —
// только find. Можно переопределить действия явно через `actions`
// (например contact-message — только create, читать чужие заявки нельзя).
const PUBLIC_CONTENT_TYPES = [
  { uid: 'specialty', kind: 'collection' },
  { uid: 'news-article', kind: 'collection' },
  { uid: 'department', kind: 'collection' },
  { uid: 'team-member', kind: 'collection' },
  { uid: 'gallery-image', kind: 'collection' },
  { uid: 'site-setting', kind: 'single' },
  { uid: 'home-page-content', kind: 'single' },
  { uid: 'about-page-content', kind: 'single' },
  { uid: 'contact-message', kind: 'collection', actions: ['create'] },
];

async function ensureLocales(strapi) {
  const localesService = strapi.plugin('i18n').service('locales');
  const existing = await localesService.find();
  const existingCodes = existing.map((l) => l.code);

  for (const locale of LOCALES) {
    if (!existingCodes.includes(locale.code)) {
      await localesService.create({ code: locale.code, name: locale.name });
      strapi.log.info(`[bootstrap] Создана локаль: ${locale.code}`);
    }
  }
}

async function ensurePublicPermissions(strapi) {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!publicRole) {
    strapi.log.warn('[bootstrap] Роль Public не найдена — пропускаю настройку прав');
    return;
  }

  for (const { uid, kind, actions: overrideActions } of PUBLIC_CONTENT_TYPES) {
    const actions = overrideActions ?? (kind === 'collection' ? ['find', 'findOne'] : ['find']);

    for (const action of actions) {
      const actionId = `api::${uid}.${uid}.${action}`;

      const existingPermission = await strapi
        .query('plugin::users-permissions.permission')
        .findOne({ where: { action: actionId, role: publicRole.id } });

      if (!existingPermission) {
        await strapi.query('plugin::users-permissions.permission').create({
          data: { action: actionId, role: publicRole.id },
        });
        strapi.log.info(`[bootstrap] Публичный доступ разрешён: ${actionId}`);
      }
    }
  }
}

module.exports = {
  register(/*{ strapi }*/) {},

  async bootstrap({ strapi }) {
    await ensureLocales(strapi);
    await ensurePublicPermissions(strapi);
  },
};
