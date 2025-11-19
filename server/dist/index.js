"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const env_1 = __importDefault(require("./config/env"));
const db_1 = __importDefault(require("./config/db"));
const app_1 = __importDefault(require("./app"));
const logger_1 = __importDefault(require("./utils/logger"));
const startServer = async () => {
    await (0, db_1.default)();
    app_1.default.listen(env_1.default.port, () => {
        logger_1.default.info(`🚀 Server ready at http://localhost:${env_1.default.port}`);
    });
};
startServer().catch((error) => {
    logger_1.default.error('Failed to start server', error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map