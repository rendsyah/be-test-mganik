"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const app_controller_1 = require("./app.controller");
const router = (0, express_1.Router)();
router.get("/app", app_controller_1.appController.getApp);
exports.default = router;
