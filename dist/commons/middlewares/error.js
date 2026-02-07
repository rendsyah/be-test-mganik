"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = void 0;
const utils_1 = require("../utils");
const errorMiddleware = (err, req, res, next) => {
    const success = false;
    const status = err.status || 500;
    const message = status < 500 ? err.message : "Internal Server Error";
    console.error(err, "DEBUG");
    (0, utils_1.response)({ res, status, success, message });
};
exports.errorMiddleware = errorMiddleware;
