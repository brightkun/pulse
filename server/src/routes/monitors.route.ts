import { Router } from "express";
import { getMonitors } from "../controllers/monitors.controller";

const router = Router();

// Официант: по адресу решает, какой функции отдать запрос
router.get("/", getMonitors);

export default router;
