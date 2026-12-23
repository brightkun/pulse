import express from "express";
import { pool } from "./plugins/pg";
import monitorsRouter from "./routes/monitors.route";
import { errorHandler } from "./middlewares/errorHandler";

// 1. Создали приложение
const app = express();

app.use(express.json());

// 2. Сказали, что отвечать на GET /api/health
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("select 1");
    res.json({ status: "ok" });
  } catch {
    res
      .status(503)
      .json({ status: "error", message: "База данных недоступна" });
  }
});

// Назначили официанта: на какой адрес и кого
app.use("/api/monitors", monitorsRouter);

app.use(errorHandler);

// 3. Запустили и слушаем порт
const port = 5100;

app.listen(port, () => {
  console.log(`Сервер запущен: http://localhost:${port}`);
});
