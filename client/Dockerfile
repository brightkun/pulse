# Контекст сборки — папка client

# 1. Зависимости и сборка
FROM node:26-alpine AS build
WORKDIR /app
# Сначала только package*.json: пока они не менялись, npm ci берётся из кеша
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Прокси /api/* вычисляется при сборке, при запуске адрес уже не поменять
ARG API_URL=http://server:5100
ENV API_URL=$API_URL
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# 2. Итоговый образ: только то, что нужно для запуска
FROM node:26-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3100
# Слушать все интерфейсы контейнера, иначе порт не пробросить наружу
ENV HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
# Стили и скрипты standalone сам не копирует
COPY --from=build --chown=node:node /app/.next/static ./.next/static

USER node
EXPOSE 3100

CMD ["node", "server.js"]
