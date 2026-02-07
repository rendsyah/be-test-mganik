import { Router } from "express";
import { inventoryController } from "./inventory.controller";
import { validationMiddleware } from "../../commons/middlewares";
import {
  GetInventoriesSchema,
  GetReportInventorySchema,
  UpdateInventorySchema,
} from "./inventory.pipe";

const router = Router();

router.get(
  "/list",
  validationMiddleware(GetInventoriesSchema, "query"),
  inventoryController.getInventories,
);
router.get(
  "/report",
  validationMiddleware(GetReportInventorySchema, "query"),
  inventoryController.getReportInventory,
);
router.patch(
  "/",
  validationMiddleware(UpdateInventorySchema),
  inventoryController.updateInventory,
);

export default router;
