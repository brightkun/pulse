import { Request, Response } from "express";
import { pool } from "../plugins/pg";

// Сервер жив, только если отвечает и база
export const getHealth = async (_req: Request, res: Response) => {
  try {
    await pool.query("select 1");
    res.json({ status: "ok" });
  } catch {
    res
      .status(503)
      .json({ status: "error", message: "База данных недоступна" });
  }
};
