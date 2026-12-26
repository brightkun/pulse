import express from "express";
import { errorHandler } from "./middlewares/errorHandler";
import healthRouter from "./routes/health.route";
import monitorsRouter from "./routes/monitors.route";

// Собирает приложение, но не запускает его: index.ts вешает его на порт,
// а тесты обращаются к нему напрямую
const createApi = () => {
  const app = express();

  app.use(express.json());

  app.use("/api/health", healthRouter);
  app.use("/api/monitors", monitorsRouter);

  // Обработчик ошибок подключается последним, после всех маршрутов
  app.use(errorHandler);

  return app;
};

export default createApi;
