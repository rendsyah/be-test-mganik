import { Router } from "express";

import appRoutes from "./modules/app/app.route";
import inventoryRoutes from "./modules/inventory/inventory.route";

const router = Router();

router.use("/", appRoutes);
router.use("/inventory", inventoryRoutes);

export default router;
