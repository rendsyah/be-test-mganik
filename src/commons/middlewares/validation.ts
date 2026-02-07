import { NextFunction, Request, Response } from "express";
import { ZodError, ZodSchema } from "zod";
import { response } from "../utils";

export const validationMiddleware =
  (schema: ZodSchema, property: "body" | "query" | "params" = "body") =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req[property]);
      if (property === "query") {
        Object.assign(req.query, parsed);
      } else {
        req[property] = parsed;
      }
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        const errors = err.issues.map((e) => ({
          path: e.path.join("."),
          message: e.message,
        }));

        console.error(err, "DEBUG");

        return response({
          res,
          status: 400,
          success: false,
          message: "Validation error",
          data: errors,
        });
      }

      next(err);
    }
  };
