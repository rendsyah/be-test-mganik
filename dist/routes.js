"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const app_route_1 = __importDefault(require("./modules/app/app.route"));
const inventory_route_1 = __importDefault(require("./modules/inventory/inventory.route"));
const router = (0, express_1.Router)();
router.use("/", app_route_1.default);
router.use("/inventory", inventory_route_1.default);
exports.default = router;
