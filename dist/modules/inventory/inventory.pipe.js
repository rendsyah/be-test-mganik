"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateInventorySchema = exports.GetReportInventorySchema = exports.GetInventoriesSchema = void 0;
const zod_1 = require("zod");
exports.GetInventoriesSchema = zod_1.z.object({
    page: zod_1.z.coerce.number().min(1).default(1),
    limit: zod_1.z.coerce.number().min(1).max(100).default(10),
});
exports.GetReportInventorySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().min(1).default(1),
    limit: zod_1.z.coerce.number().min(1).max(100).default(10),
    product_id: zod_1.z.coerce.number().min(1).optional(),
    action: zod_1.z.enum(["IN", "OUT", "ADJUST"]).optional(),
    start_date: zod_1.z.string().optional(),
    end_date: zod_1.z.string().optional(),
});
exports.UpdateInventorySchema = zod_1.z.object({
    product_id: zod_1.z.number().min(1),
    action: zod_1.z.enum(["IN", "OUT", "ADJUST"]),
    quantity: zod_1.z.number().min(1),
    note: zod_1.z.string(),
});
