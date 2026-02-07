"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundMiddleware = void 0;
const utils_1 = require("../utils");
const notFoundMiddleware = (req, res, next) => {
    const success = false;
    const status = 404;
    const message = "Not Found";
    (0, utils_1.response)({ res, status, success, message });
};
exports.notFoundMiddleware = notFoundMiddleware;
