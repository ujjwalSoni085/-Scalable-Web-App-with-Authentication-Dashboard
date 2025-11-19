"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listTaskValidator = exports.updateTaskValidator = exports.createTaskValidator = void 0;
const celebrate_1 = require("celebrate");
const baseTaskSchema = {
    title: celebrate_1.Joi.string().min(3).max(120),
    description: celebrate_1.Joi.string().allow('', null),
    status: celebrate_1.Joi.string().valid('todo', 'in_progress', 'done'),
    priority: celebrate_1.Joi.string().valid('low', 'medium', 'high'),
    dueDate: celebrate_1.Joi.date().allow(null),
    tags: celebrate_1.Joi.array().items(celebrate_1.Joi.string()).max(10),
};
exports.createTaskValidator = {
    [celebrate_1.Segments.BODY]: celebrate_1.Joi.object({
        ...baseTaskSchema,
        title: baseTaskSchema.title.required(),
    }),
};
exports.updateTaskValidator = {
    [celebrate_1.Segments.BODY]: celebrate_1.Joi.object(baseTaskSchema).min(1),
};
exports.listTaskValidator = {
    [celebrate_1.Segments.QUERY]: celebrate_1.Joi.object({
        search: celebrate_1.Joi.string(),
        status: baseTaskSchema.status,
        priority: baseTaskSchema.priority,
        page: celebrate_1.Joi.number().min(1).default(1),
        limit: celebrate_1.Joi.number().min(1).max(100).default(10),
    }),
};
//# sourceMappingURL=task.validation.js.map