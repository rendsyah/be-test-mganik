"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.appController = void 0;
const utils_1 = require("../../commons/utils");
const app_service_1 = require("./app.service");
exports.appController = {
    getApp: (0, utils_1.catchException)(async (req, res) => {
        (0, utils_1.response)({
            res,
            status: 200,
            success: true,
            message: "Success",
            data: await app_service_1.appService.getApp(),
        });
    }),
};
