import { Request, Response } from "express";
import { catchException, response } from "../../commons/utils";
import { inventoryService } from "./inventory.service";
import {
  GetInventoriesDto,
  GetReportInventoryDto,
  UpdateInventoryDto,
} from "./inventory.dto";

export const inventoryController = {
  getInventories: catchException(async (req: Request, res: Response) => {
    response({
      res,
      status: 200,
      success: true,
      message: "Success",
      data: await inventoryService.getInventories(
        req.query as unknown as GetInventoriesDto,
      ),
    });
  }),
  getReportInventory: catchException(async (req: Request, res: Response) => {
    response({
      res,
      status: 200,
      success: true,
      message: "Success",
      data: await inventoryService.getReportInventory(
        req.query as unknown as GetReportInventoryDto,
      ),
    });
  }),
  updateInventory: catchException(async (req: Request, res: Response) => {
    response({
      res,
      status: 200,
      success: true,
      message: "Success",
      data: await inventoryService.updateInventory(
        req.body as unknown as UpdateInventoryDto,
      ),
    });
  }),
};
