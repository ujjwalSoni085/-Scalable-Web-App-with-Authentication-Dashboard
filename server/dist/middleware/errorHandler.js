"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const celebrate_1 = require("celebrate");
const logger_1 = __importDefault(require("../utils/logger"));
const apiError_1 = __importDefault(require("../utils/apiError"));
const errorHandler = (err, _req, res, _next) => {
    void _next;
    if ((0, celebrate_1.isCelebrateError)(err)) {
        const validation = Array.from(err.details.entries()).map(([segment, detail]) => ({
            segment,
            message: detail.message,
        }));
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: validation,
        });
    }
    const statusCode = err instanceof apiError_1.default ? err.statusCode : (err.statusCode ?? 500);
    const message = err.message ?? 'Something went wrong. Please try again later.';
    if (statusCode >= 500) {
        logger_1.default.error('Server Error:', err);
    }
    const response = {
        success: false,
        message,
    };
    if (err.details) {
        response.details = err.details;
    }
    return res.status(statusCode).json(response);
};
exports.default = errorHandler;
//# sourceMappingURL=errorHandler.js.map