"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.response = void 0;
const response = ({ res, status = 200, message = "Success", data, success = true, }) => {
    return res.status(status).json({
        success,
        message,
        data,
    });
};
exports.response = response;
