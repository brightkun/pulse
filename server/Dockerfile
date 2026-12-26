# Контекст сборки — папка server

# 1. Сборка: ставим всё и компилируем TypeScript в dist
FROM node:26-alpine AS build
WORKDIR /app
# Сначала только package*.json: пока они не менялись, npm ci берётся из кеша
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# 2. Зависимости для запуска, без TypeScript и тестов
FROM node:26-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# 3. Итоговый образ
FROM node:26-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
COPY db ./db

# Процесс работает не от root
USER node
EXPOSE 5100

# Сначала миграции: если упали, сервер не стартует.
# exec ставит node на место sh, чтобы сигнал остановки от Docker дошёл до него
CMD ["sh", "-c", "node dist/scripts/migrate.js && exec node dist/index.js"]
