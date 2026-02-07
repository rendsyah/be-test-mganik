"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.catchException = void 0;
const catchException = (fn) => {
    return (req, res, next) => {
        return Promise.resolve(fn(req, res, next)).catch(next);
    };
};
exports.catchException = catchException;
