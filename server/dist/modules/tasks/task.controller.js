"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTaskHandler = exports.updateTaskHandler = exports.getTaskHandler = exports.listTaskHandler = exports.createTaskHandler = void 0;
const task_service_1 = require("./task.service");
const createTaskHandler = async (req, res) => {
    const payload = req.body;
    const normalized = {
        ...payload,
        dueDate: payload.dueDate ? new Date(payload.dueDate) : undefined,
    };
    const task = await (0, task_service_1.createTask)(req.user.userId, normalized);
    return res.status(201).json({
        success: true,
        message: 'Task created',
        data: task,
    });
};
exports.createTaskHandler = createTaskHandler;
const listTaskHandler = async (req, res) => {
    const data = await (0, task_service_1.listTasks)({
        owner: req.user.userId,
        search: req.query.search,
        status: req.query.status,
        priority: req.query.priority,
        page: Number(req.query.page) || 1,
        limit: Number(req.query.limit) || 10,
    });
    return res.status(200).json({
        success: true,
        data,
    });
};
exports.listTaskHandler = listTaskHandler;
const getTaskHandler = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ success: false, message: 'Task id is required' });
    }
    const task = await (0, task_service_1.findTask)(req.user.userId, id);
    if (!task) {
        return res.status(404).json({ success: false, message: 'Task not found' });
    }
    return res.status(200).json({ success: true, data: task });
};
exports.getTaskHandler = getTaskHandler;
const updateTaskHandler = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ success: false, message: 'Task id is required' });
    }
    const payload = req.body;
    const normalized = {
        ...payload,
        dueDate: payload.dueDate ? new Date(payload.dueDate) : undefined,
    };
    const task = await (0, task_service_1.updateTask)(req.user.userId, id, normalized);
    if (!task) {
        return res.status(404).json({ success: false, message: 'Task not found' });
    }
    return res.status(200).json({
        success: true,
        message: 'Task updated',
        data: task,
    });
};
exports.updateTaskHandler = updateTaskHandler;
const deleteTaskHandler = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ success: false, message: 'Task id is required' });
    }
    const task = await (0, task_service_1.deleteTask)(req.user.userId, id);
    if (!task) {
        return res.status(404).json({ success: false, message: 'Task not found' });
    }
    return res.status(200).json({ success: true, message: 'Task deleted' });
};
exports.deleteTaskHandler = deleteTaskHandler;
//# sourceMappingURL=task.controller.js.map