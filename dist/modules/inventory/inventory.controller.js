"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inventoryController = void 0;
const utils_1 = require("../../commons/utils");
const inventory_service_1 = require("./inventory.service");
exports.inventoryController = {
    getInventories: (0, utils_1.catchException)(async (req, res) => {
        (0, utils_1.response)({
            res,
            status: 200,
            success: true,
            message: "Success",
            data: await inventory_service_1.inventoryService.getInventories(req.query),
        });
    }),
    getReportInventory: (0, utils_1.catchException)(async (req, res) => {
        (0, utils_1.response)({
            res,
            status: 200,
            success: true,
            message: "Success",
            data: await inventory_service_1.inventoryService.getReportInventory(req.query),
        });
    }),
    updateInventory: (0, utils_1.catchException)(async (req, res) => {
        (0, utils_1.response)({
            res,
            status: 200,
            success: true,
            message: "Success",
            data: await inventory_service_1.inventoryService.updateInventory(req.body),
        });
    }),
};
