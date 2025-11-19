"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const celebrate_1 = require("celebrate");
const auth_1 = __importDefault(require("../../middleware/auth"));
const profile_controller_1 = require("./profile.controller");
const profile_validation_1 = require("./profile.validation");
const router = (0, express_1.Router)();
router.use(auth_1.default);
router.get('/', profile_controller_1.fetchProfile);
router.put('/', (0, celebrate_1.celebrate)(profile_validation_1.updateProfileValidator), profile_controller_1.patchProfile);
exports.default = router;
//# sourceMappingURL=profile.routes.js.map