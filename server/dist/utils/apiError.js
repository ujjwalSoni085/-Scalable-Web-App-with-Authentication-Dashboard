"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ApiError extends Error {
    statusCode;
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        Error.captureStackTrace?.(this, ApiError);
    }
}
exports.default = ApiError;
//# sourceMappingURL=apiError.js.map