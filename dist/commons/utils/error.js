"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorException = void 0;
class ErrorException extends Error {
    constructor(message, status = 500) {
        super(message);
        this.status = status;
        this.name = "ErrorException";
    }
}
exports.ErrorException = ErrorException;
