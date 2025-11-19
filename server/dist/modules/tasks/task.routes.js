"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const celebrate_1 = require("celebrate");
const auth_1 = __importDefault(require("../../middleware/auth"));
const task_controller_1 = require("./task.controller");
const task_validation_1 = require("./task.validation");
const router = (0, express_1.Router)();
router.use(auth_1.default);
router.get('/', (0, celebrate_1.celebrate)(task_validation_1.listTaskValidator), task_controller_1.listTaskHandler);
router.post('/', (0, celebrate_1.celebrate)(task_validation_1.createTaskValidator), task_controller_1.createTaskHandler);
router.get('/:id', task_controller_1.getTaskHandler);
router.patch('/:id', (0, celebrate_1.celebrate)(task_validation_1.updateTaskValidator), task_controller_1.updateTaskHandler);
router.delete('/:id', task_controller_1.deleteTaskHandler);
exports.default = router;
//# sourceMappingURL=task.routes.js.map