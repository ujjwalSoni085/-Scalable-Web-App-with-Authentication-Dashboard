"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listTasks = exports.findTask = exports.deleteTask = exports.updateTask = exports.createTask = void 0;
const task_model_1 = __importDefault(require("./task.model"));
const createTask = (owner, payload) => task_model_1.default.create({ ...payload, owner });
exports.createTask = createTask;
const updateTask = (owner, id, payload) => task_model_1.default.findOneAndUpdate({ _id: id, owner }, payload, {
    new: true,
    runValidators: true,
});
exports.updateTask = updateTask;
const deleteTask = (owner, id) => task_model_1.default.findOneAndDelete({ _id: id, owner });
exports.deleteTask = deleteTask;
const findTask = (owner, id) => task_model_1.default.findOne({ _id: id, owner });
exports.findTask = findTask;
const listTasks = async ({ owner, search, status, priority, page = 1, limit = 10, }) => {
    const query = { owner };
    if (status)
        query.status = status;
    if (priority)
        query.priority = priority;
    if (search)
        query.title = { $regex: search, $options: 'i' };
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
        task_model_1.default.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
        task_model_1.default.countDocuments(query),
    ]);
    return {
        items,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    };
};
exports.listTasks = listTasks;
//# sourceMappingURL=task.service.js.map