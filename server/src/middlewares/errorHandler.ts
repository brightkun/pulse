import { NextFunction, Request, Response } from "express";
import { DatabaseError } from "pg";
import { ZodError } from "zod";

// Сюда приходят все ошибки приложения, здесь выбираются код и текст ответа
export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  // Не используется, но обязателен: по 4 параметрам Express узнаёт обработчик ошибок
  _next: NextFunction,
) => {
  // Данные не прошли схему: ошибся клиент, показываем ему, в каких полях
  if (err instanceof ZodError) {
    return res
      .status(400)
      .json({ message: "Некорректные данные", issues: err.issues });
  }

  // 23505 — код Postgres «такое значение уже есть», у нас это повтор url
  if (err instanceof DatabaseError && err.code === "23505") {
    return res.status(409).json({ message: "Такой адрес уже есть" });
  }

  // Остальное сломалось у нас: подробности себе в терминал, клиенту общая фраза
  console.error(err);
  res.status(500).json({ message: "Внутренняя ошибка сервера" });
};
