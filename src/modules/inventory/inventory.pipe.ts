import { z } from "zod";

export const GetInventoriesSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
});

export const GetReportInventorySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  product_id: z.coerce.number().min(1).optional(),
  action: z.enum(["IN", "OUT", "ADJUST"]).optional(),
  start_date: z.string().optional(),
  end_date: z.string().optional(),
});

export const UpdateInventorySchema = z.object({
  product_id: z.number().min(1),
  action: z.enum(["IN", "OUT", "ADJUST"]),
  quantity: z.number().min(1),
  note: z.string(),
});
