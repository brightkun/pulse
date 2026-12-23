import { z } from "zod";

// Бланк заказа: какие поля обязаны прийти в POST и какими они должны быть
export const monitorBodySchema = z.object({
  // текст → обрезать пробелы по краям → проверить длину, иначе эта ошибка
  name: z.string().trim().min(1, "Введите название"),

  // адрес сайта, протокол только http или https
  url: z.url({
    protocol: /^https?$/,
    error: "Нужен полный адрес, например https://example.com",
  }),
});

// Тип делаем из схемы, чтобы не писать те же поля второй раз
export type MonitorInput = z.infer<typeof monitorBodySchema>;
