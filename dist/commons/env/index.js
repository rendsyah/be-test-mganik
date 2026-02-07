"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.API_CONFIG = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.API_CONFIG = {
    // API CONFIG
    API_NAME: process.env.API_NAME,
    API_PORT: Number(process.env.API_PORT) || 5000,
};
