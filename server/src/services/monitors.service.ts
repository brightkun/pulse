import { pool } from "../plugins/pg";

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
