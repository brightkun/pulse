# pulse

Монитор доступности сайтов: раз в минуту проверяет адреса, сообщает о падении в Telegram и показывает аптайм на публичной странице.

**В разработке.** Сейчас готов API мониторов: список и добавление. Дальше воркер с проверками, инциденты с уведомлениями в Telegram и статус-страница с графиками.

## Стек

- **Сервер:** Express 5, TypeScript, PostgreSQL (`pg`, чистый SQL), zod
- **Клиент:** Next.js, TypeScript, sass, React Query
- **Тесты:** Vitest и Supertest на настоящей базе
- **Инфраструктура:** Docker Compose, GitHub Actions

## Запуск в Docker

```bash
docker compose up --build
```

Откроется на http://localhost:3100.

## Запуск для разработки

Нужны Node.js 26 и PostgreSQL 18.

```bash
createdb pulse
cd server
cp .env.example .env   # подставить своего пользователя базы
npm ci
npm run db:migrate
npm run dev            # http://localhost:5100
```

В другом терминале:

```bash
cd client
npm ci
npm run dev            # http://localhost:3100
```

## Проверки

```bash
createdb pulse_test    # один раз, тесты работают в отдельной базе
cd server
npm run lint && npm run typecheck && npm test
```

## API

| Метод | Адрес | Что делает |
| --- | --- | --- |
| `GET` | `/api/health` | Проверяет сервер и базу |
| `GET` | `/api/monitors` | Список мониторов |
| `POST` | `/api/monitors` | Добавляет монитор: `{ "name": "GitHub", "url": "https://github.com" }` |

Ошибки: `400` — некорректные данные, `409` — такой адрес уже есть.
