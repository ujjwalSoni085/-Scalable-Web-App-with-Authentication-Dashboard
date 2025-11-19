"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const celebrate_1 = require("celebrate");
const auth_controller_1 = require("./auth.controller");
const auth_validation_1 = require("./auth.validation");
const router = (0, express_1.Router)();
router.post('/signup', (0, celebrate_1.celebrate)(auth_validation_1.signupValidator), auth_controller_1.signup);
router.post('/login', (0, celebrate_1.celebrate)(auth_validation_1.loginValidator), auth_controller_1.login);
router.post('/logout', auth_controller_1.logout);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map