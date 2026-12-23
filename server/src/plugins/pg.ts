import { Pool } from "pg";
import { requireEnv } from "../config/env";

// Пул: несколько готовых подключений к базе, запросы берут свободное и возвращают обратно
export const pool = new Pool({
  host: requireEnv("DB_HOST"),
  database: requireEnv("DB_NAME"),
  user: requireEnv("DB_USER"),
  password: process.env.DB_PASSWORD, // локально пароль не нужен, понадобится на сервере
  connectionTimeoutMillis: 5000,
});
