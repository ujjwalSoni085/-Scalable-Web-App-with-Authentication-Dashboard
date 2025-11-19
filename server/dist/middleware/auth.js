"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = __importDefault(require("../config/env"));
const auth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    const [, token] = authHeader.split(' ');
    if (!token) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, env_1.default.jwtSecret);
        req.user = decoded;
        return next();
    }
    catch {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};
exports.default = auth;
//# sourceMappingURL=auth.js.map