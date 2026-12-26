import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["test/**/*.test.ts"],
    // Тесты стирают таблицы, поэтому база у них своя, а не рабочая pulse
    env: { DB_NAME: "pulse_test" },
    setupFiles: ["test/setup.ts"],
    // База одна на все файлы: параллельно они мешали бы друг другу
    fileParallelism: false,
  },
});
