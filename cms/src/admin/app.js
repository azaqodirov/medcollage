import { Lightbulb, ExternalLink } from '@strapi/icons';

// Адрес сайта, на который ведёт пункт «Наш сайт» в левом меню.
// На проде замените на реальный домен (например https://medcollege.tj).
const SITE_URL = 'http://localhost:5173';

const config = {
  // Ограничиваем список языков интерфейса Strapi до тех, что реально нужны
  // сотрудникам колледжа (полного таджикского перевода интерфейса Strapi
  // не существует — сама программа поддерживает только эти языки).
  // Каждый сотрудник выбирает язык интерфейса сам: аватар (справа вверху) →
  // Profile → Interface language.
  locales: ['ru', 'en'],
};

// Регистрация виджетов доступна только на полном экземпляре StrapiApp,
// который передаётся в register(app), а не в bootstrap(app) (там — урезанный
// набор хелперов без .widgets).
const register = (app) => {
  app.widgets.register({
    id: 'college-help-guide',
    icon: Lightbulb,
    title: { id: 'college-help-guide.title', defaultMessage: 'Как пользоваться сайтом' },
    component: () => import('./components/HelpWidget.jsx').then((m) => m.default),
    pluginId: 'college-help',
  });

  // Пункт в левом меню, открывающий сайт колледжа в новой вкладке —
  // тот же приём, что использует сама Strapi для пункта «Marketplace».
  app.addMenuLink({
    to: SITE_URL,
    target: '_blank',
    icon: ExternalLink,
    intlLabel: { id: 'college-help.site-link', defaultMessage: 'Наш сайт' },
    permissions: [],
    position: 1,
  });
};

export default {
  config,
  register,
};
