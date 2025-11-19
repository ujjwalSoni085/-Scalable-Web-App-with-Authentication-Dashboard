import { Segments, Joi } from 'celebrate';

const baseTaskSchema = {
  title: Joi.string().min(3).max(120),
  description: Joi.string().allow('', null),
  status: Joi.string().valid('todo', 'in_progress', 'done'),
  priority: Joi.string().valid('low', 'medium', 'high'),
  dueDate: Joi.date().allow(null),
  tags: Joi.array().items(Joi.string()).max(10),
};

export const createTaskValidator = {
  [Segments.BODY]: Joi.object({
    ...baseTaskSchema,
    title: baseTaskSchema.title.required(),
  }),
};

export const updateTaskValidator = {
  [Segments.BODY]: Joi.object(baseTaskSchema).min(1),
};

export const listTaskValidator = {
  [Segments.QUERY]: Joi.object({
    search: Joi.string(),
    status: baseTaskSchema.status,
    priority: baseTaskSchema.priority,
    page: Joi.number().min(1).default(1),
    limit: Joi.number().min(1).max(100).default(10),
  }),
};
