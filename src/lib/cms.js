const CMS_URL = import.meta.env.VITE_CMS_URL || 'http://localhost:1337';

export function mediaUrl(media) {
  const url = media?.url;
  if (!url) return null;
  return url.startsWith('http') ? url : `${CMS_URL}${url}`;
}

// Пока редактор не загрузил реальное фото через CMS — показываем плейсхолдер,
// чтобы вёрстка не «ломалась» на пустых карточках.
export function imageOrPlaceholder(media, seed, size = '800/600') {
  return mediaUrl(media) || `https://picsum.photos/seed/medcollege-${seed}/${size}`;
}

async function request(path, { locale, params } = {}) {
  const url = new URL(CMS_URL + path);
  if (locale) url.searchParams.set('locale', locale);
  url.searchParams.set('populate', '*');
  for (const [key, value] of Object.entries(params || {})) {
    url.searchParams.set(key, value);
  }

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Ошибка запроса к CMS (${res.status}): ${path}`);
  }
  const json = await res.json();
  return json.data;
}

export function fetchCollection(endpoint, locale, options = {}) {
  const params = { 'pagination[pageSize]': 100 };
  if (options.sort) params.sort = options.sort;
  if (options.filters) Object.assign(params, options.filters);
  return request(`/api/${endpoint}`, { locale, params });
}

export function fetchSingle(endpoint, locale) {
  return request(`/api/${endpoint}`, { locale });
}

// Отправка формы обратной связи — публичная роль в CMS может только
// создавать такие записи, читать чужие заявки с фронтенда нельзя.
export async function submitContactMessage(payload) {
  const res = await fetch(`${CMS_URL}/api/contact-messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: payload }),
  });
  if (!res.ok) {
    throw new Error(`Не удалось отправить сообщение (${res.status})`);
  }
  return res.json();
}
