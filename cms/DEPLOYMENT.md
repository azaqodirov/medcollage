# Развёртывание CMS на продакшн-сервере

Этот документ — пошаговая инструкция для выката Strapi на ваш VPS
(Docker + Postgres + Nginx + TLS). Если это делает не тот, кто собирал
проект — дайте это разработчику вместе с SSH-доступом к серверу.

## Что понадобится заранее

- Linux VPS с установленным Docker и Docker Compose (`docker --version`,
  `docker compose version`)
- Домен/поддомен для CMS, например `cms.medcollege.tj`, с DNS A-записью,
  указывающей на IP сервера
- Открытые порты 80 и 443 на файрволе сервера

## 1. Скопировать проект на сервер

Скопируйте папку `cms/` на сервер (например, через `git clone` вашего
репозитория или `scp`). Дальше все команды выполняются внутри `cms/`
на сервере.

## 2. Настроить `.env`

```bash
cp .env.example .env
```

Заполните в `.env`:

- `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`,
  `JWT_SECRET`, `ENCRYPTION_KEY` — сгенерируйте случайные значения:
  ```bash
  openssl rand -base64 32
  ```
  (запустите отдельно для каждого поля; `APP_KEYS` — это 2-4 значения
  через запятую)
- `CORS_ALLOWED_ORIGINS` — домен основного сайта, например
  `https://medcollege.tj,https://www.medcollege.tj`
- `DATABASE_PASSWORD` — придумайте надёжный пароль для Postgres

## 3. Указать домен в конфиге Nginx

В `nginx/conf.d/cms.conf` замените все вхождения `CMS_DOMAIN` на реальный
домен (например `cms.medcollege.tj`).

## 4. Первый запуск (без TLS, чтобы получить сертификат)

Перед первым запуском в `cms.conf` временно закомментируйте блок
`server { listen 443 ... }` (сертификата ещё нет, nginx не запустится
с несуществующими путями к сертификату) — оставьте только блок `listen 80`
без редиректа на https.

```bash
docker compose up -d postgres strapi nginx
```

Проверьте, что `http://CMS_DOMAIN` отвечает (должен проксироваться на Strapi).

## 5. Выпустить TLS-сертификат

```bash
docker compose run --rm certbot certonly --webroot -w /var/www/certbot \
  -d CMS_DOMAIN --email your@email.com --agree-tos --no-eff-email
```

После успешного выпуска верните в `cms.conf` полный конфиг (блок 443 +
редирект с 80 на 443, как в исходном файле) и перезапустите nginx:

```bash
docker compose restart nginx
```

Certbot-контейнер в `docker-compose.yml` дальше сам продлевает сертификат
каждые 12 часов (проверяет срок и продлевает, если нужно).

## 6. Проверить, что всё поднялось

```bash
docker compose ps
docker compose logs -f strapi
```

Откройте `https://CMS_DOMAIN/admin` — должна открыться форма создания
первого администратора.

## 7. Создать администратора и импортировать контент

1. Создайте первого админа через форму в браузере (это станет главным
   аккаунтом — используйте рабочую почту и надёжный пароль).
2. Settings → API Tokens → Create new API Token → тип **Full access**,
   без срока действия для разового запуска. Скопируйте токен.
3. С машины, где есть исходники сайта (папка `src/i18n/locales`), выполните:
   ```bash
   CMS_URL=https://CMS_DOMAIN CMS_API_TOKEN=<токен> node scripts/seed.mjs
   ```
4. **Удалите этот API-токен** после успешного переноса (Settings → API
   Tokens) — он был full-access и не должен оставаться в системе.

## 8. Настроить роль «Редактор» для сотрудников колледжа

Это делается один раз через админку (Settings → Administration panel →
Roles → Create new role):

1. Название: например «Редактор контента»
2. В разделе Permissions включите доступ **Content Manager** только к:
   Specialty, News Article, Department, Team Member, Gallery Image,
   Site Settings, Home Page Content, About Page Content — действия
   Create/Read/Update/Delete (Publish — по желанию, если хотите, чтобы
   редактор мог сам публиковать без вашего участия)
3. Также дайте доступ к **Заявки с сайта** (Contact Message) —
   действия Read и Update (чтобы отмечать заявки прочитанными),
   Create/Delete не нужны. Это заявки с формы обратной связи на
   `/contact` — читать их можно только через админку, с сайта они
   недоступны никому, кроме отправителя в момент отправки.
3. **Не** давайте доступ к Settings, Users & Permissions Plugin,
   Content-Type Builder, Roles, Marketplace — это административные
   разделы, они должны остаться только у вас. Без этих прав
   соответствующие пункты (включая «магазин»-иконку Marketplace в левом
   меню) у сотрудников с ролью «Редактор» просто не будут отображаться.

   Важно: на вашем собственном аккаунте (Super Admin) Marketplace и
   Settings скрыть нельзя — Strapi специально не даёт ограничить
   суперадмина, чтобы владелец сайта не мог сам себя случайно
   заблокировать. Это касается только отдельных аккаунтов сотрудников,
   которых вы создадите с ролью «Редактор» на следующем шаге.
4. Сохраните роль, затем создайте пользователей (Settings → Administration
   panel → Users → Invite user) с этой ролью для сотрудников, которые
   будут наполнять сайт

## 9. Указать сайту адрес CMS

В проекте сайта (корень репозитория, не `cms/`) в `.env` на продакшене
задайте:

```
VITE_CMS_URL=https://CMS_DOMAIN
```

и пересоберите сайт (`npm run build`).

## 10. Бэкапы

Настройте на сервере cron-задачу (вне Docker) для ежедневного бэкапа:

```bash
#!/bin/sh
# /etc/cron.daily/strapi-backup (chmod +x)
cd /path/to/cms
docker compose exec -T postgres pg_dump -U strapi strapi | gzip > /backups/strapi-db-$(date +%F).sql.gz
docker run --rm -v cms_strapi_uploads:/data -v /backups:/backup alpine \
  tar czf /backup/strapi-uploads-$(date +%F).tar.gz -C /data .
find /backups -mtime +14 -delete
```

Скопируйте `/backups` за пределы сервера регулярно (rclone на облачное
хранилище, другой сервер и т.п.) — локальные бэкапы не спасут при потере
самого сервера.

## 11. Обновление CMS в будущем

```bash
git pull   # если используете git
docker compose build strapi
docker compose up -d strapi
```

Периодически проверяйте `npm outdated` / `npx @strapi/upgrade` на
уязвимости и обновления Strapi — это self-hosted софт, патчи безопасности
нужно накатывать вручную.
