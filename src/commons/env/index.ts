import dotenv from "dotenv";
dotenv.config();

export const API_CONFIG = {
  // API CONFIG
  API_NAME: process.env.API_NAME,
  API_PORT: Number(process.env.API_PORT) || 5000,
};
