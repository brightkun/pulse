import { pool } from "../plugins/pg";
import { MonitorInput } from "../schemas/monitors.schema";

export type Monitor = {
  id: number;
  name: string;
  url: string;
  isActive: boolean;
};

// Кладовщик: только здесь пишем SQL
export const listMonitors = async (): Promise<Monitor[]> => {
  const { rows } = await pool.query<Monitor>(
    `select id, name, url, is_active as "isActive"
     from monitors
     order by id`,
  );

  return rows;
};

// Записал монитор → база дала ему id → вернул готовую строку
export const createMonitor = async (input: MonitorInput): Promise<Monitor> => {
  const { rows } = await pool.query<Monitor>(
    `insert into monitors (name, url)
     values ($1, $2)
     returning id, name, url, is_active as "isActive"`,
    [input.name, input.url], // значения для $1 и $2, по порядку
  );
  const monitor = rows[0]; // база отвечает массивом, даже если строка одна

  if (!monitor) throw new Error("Монитор не создался");

  return monitor;
};
