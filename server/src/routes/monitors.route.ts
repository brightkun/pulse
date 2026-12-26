import { Router } from "express";
import { createMonitor, getMonitors } from "../controllers/monitors.controller";

const router = Router();

router.get("/", getMonitors);
router.post("/", createMonitor);

export default router;
