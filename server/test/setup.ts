import { afterAll, beforeAll, beforeEach } from "vitest";
import { pool } from "../src/plugins/pg";
import { migrate } from "../src/scripts/migrate";

beforeAll(async () => {
  // Страховка: ниже стоит truncate, рабочую базу он бы очистил
  const { rows } = await pool.query<{ name: string }>(
    "select current_database() as name",
  );
  if (!rows[0]?.name.endsWith("_test")) {
    throw new Error("Тесты запускаются только на базе с именем *_test");
  }

  await migrate();
});

// Каждый тест начинает с пустых таблиц, id снова идут с 1
beforeEach(async () => {
  await pool.query("truncate monitors restart identity cascade");
});

afterAll(async () => {
  await pool.end();
});
