"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const celebrate_1 = require("celebrate");
const env_1 = __importDefault(require("./config/env"));
const rateLimiter_1 = __importDefault(require("./middleware/rateLimiter"));
const routes_1 = __importDefault(require("./routes"));
const errorHandler_1 = __importDefault(require("./middleware/errorHandler"));
const app = (0, express_1.default)();
const corsOrigins = env_1.default.corsOrigins.length > 0 ? env_1.default.corsOrigins : [env_1.default.clientUrl];
app.use((0, cors_1.default)({
    origin: corsOrigins,
    credentials: true,
}));
app.use((0, helmet_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, morgan_1.default)(env_1.default.isProd ? 'combined' : 'dev'));
app.get('/health', (_req, res) => res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() }));
app.use('/api', rateLimiter_1.default, routes_1.default);
app.use('*', (_req, res) => res.status(404).json({ success: false, message: 'Route not found' }));
app.use((0, celebrate_1.errors)());
app.use(errorHandler_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map