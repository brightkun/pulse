import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { pool } from "../plugins/pg";

// Путь одинаковый и для src/scripts, и для собранного dist/scripts
const MIGRATIONS_DIR = path.resolve(__dirname, "../../db/migrations");

// Накатывает по порядку файлы из db/migrations, которых ещё нет в таблице migrations.
// Каждый файл идёт своей транзакцией: упал посередине — база остаётся как до него
export const migrate = async (): Promise<string[]> => {
  const files = (await readdir(MIGRATIONS_DIR))
    .filter((file) => file.endsWith(".sql"))
    .sort();
  const applied: string[] = [];
  const client = await pool.connect();

  try {
    await client.query(
      `create table if not exists migrations (
         name text primary key,
         applied_at timestamptz not null default now()
       )`,
    );

    const { rows } = await client.query<{ name: string }>(
      "select name from migrations",
    );
    const done = new Set(rows.map((row) => row.name));

    for (const file of files) {
      if (done.has(file)) continue;

      const sql = await readFile(path.join(MIGRATIONS_DIR, file), "utf8");

      try {
        await client.query("begin");
        await client.query(sql);
        await client.query("insert into migrations (name) values ($1)", [file]);
        await client.query("commit");
      } catch (err) {
        await client.query("rollback");
        throw new Error(`Миграция ${file} не применилась`, { cause: err });
      }

      applied.push(file);
    }
  } finally {
    client.release();
  }

  return applied;
};

// Запуск командой npm run db:migrate. При импорте из тестов этот блок не выполняется
if (require.main === module) {
  migrate()
    .then((applied) => {
      console.log(
        applied.length ? `Применены: ${applied.join(", ")}` : "Новых миграций нет",
      );
    })
    .catch((err) => {
      console.error(err);
      process.exitCode = 1;
    })
    .finally(() => pool.end());
}
