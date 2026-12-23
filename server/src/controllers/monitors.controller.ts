import { Request, Response } from "express";
import { monitorBodySchema } from "../schemas/monitors.schema";
import * as monitorsService from "../services/monitors.service";

// Повар: берёт данные у сервиса и отдаёт ответ
export const getMonitors = async (_req: Request, res: Response) => {
  const monitors = await monitorsService.listMonitors();

  res.json(monitors);
};

// Взял заказ → сверил с бланком → отдал кладовщику → ответил 201 «создано»
export const createMonitor = async (req: Request, res: Response) => {
  const input = monitorBodySchema.parse(req.body);
  const monitor = await monitorsService.createMonitor(input);

  res.status(201).json(monitor);
};
