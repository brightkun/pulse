import { Router } from "express";
import { createMonitor, getMonitors } from "../controllers/monitors.controller";

const router = Router();

// Официант: по адресу решает, какой функции отдать запрос
router.get("/", getMonitors);
router.post("/", createMonitor);

export default router;
