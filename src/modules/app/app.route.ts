import { Router } from "express";
import { appController } from "./app.controller";

const router = Router();

router.get("/app", appController.getApp);

export default router;
