"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationMiddleware = void 0;
const zod_1 = require("zod");
const utils_1 = require("../utils");
const validationMiddleware = (schema, property = "body") => (req, res, next) => {
    try {
        const parsed = schema.parse(req[property]);
        if (property === "query") {
            Object.assign(req.query, parsed);
        }
        else {
            req[property] = parsed;
        }
        next();
    }
    catch (err) {
        if (err instanceof zod_1.ZodError) {
            const errors = err.issues.map((e) => ({
                path: e.path.join("."),
                message: e.message,
            }));
            console.error(err, "DEBUG");
            return (0, utils_1.response)({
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
exports.validationMiddleware = validationMiddleware;
