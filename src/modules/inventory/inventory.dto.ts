import { z } from "zod";
import {
  GetInventoriesSchema,
  GetReportInventorySchema,
  UpdateInventorySchema,
} from "./inventory.pipe";

export type GetInventoriesDto = z.infer<typeof GetInventoriesSchema>;
export type GetReportInventoryDto = z.infer<typeof GetReportInventorySchema>;
export type UpdateInventoryDto = z.infer<typeof UpdateInventorySchema>;
