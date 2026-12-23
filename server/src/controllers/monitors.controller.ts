import { Request, Response } from "express";
import * as monitorsService from "../services/monitors.service";

// Повар: берёт данные у сервиса и отдаёт ответ
export const getMonitors = async (_req: Request, res: Response) => {
  const monitors = await monitorsService.listMonitors();

  res.json(monitors);
};
