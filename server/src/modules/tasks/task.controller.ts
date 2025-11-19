import { Request, Response } from 'express';
import { TaskDocument, TaskPriority, TaskStatus } from './task.model';
import { createTask, deleteTask, findTask, listTasks, updateTask } from './task.service';

type TaskPayload = {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string;
  tags?: string[];
};

export const createTaskHandler = async (req: Request, res: Response) => {
  const payload = req.body as TaskPayload;
  const normalized: Partial<TaskDocument> = {
    ...payload,
    dueDate: payload.dueDate ? new Date(payload.dueDate) : undefined,
  };
  const task = await createTask(req.user!.userId, normalized);
  return res.status(201).json({
    success: true,
    message: 'Task created',
    data: task,
  });
};

export const listTaskHandler = async (req: Request, res: Response) => {
  const data = await listTasks({
    owner: req.user!.userId,
    search: req.query.search as string,
    status: req.query.status as string,
    priority: req.query.priority as string,
    page: Number(req.query.page) || 1,
    limit: Number(req.query.limit) || 10,
  });

  return res.status(200).json({
    success: true,
    data,
  });
};

export const getTaskHandler = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ success: false, message: 'Task id is required' });
  }

  const task = await findTask(req.user!.userId, id);
  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found' });
  }

  return res.status(200).json({ success: true, data: task });
};

export const updateTaskHandler = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ success: false, message: 'Task id is required' });
  }

  const payload = req.body as Partial<TaskPayload>;
  const normalized: Partial<TaskDocument> = {
    ...payload,
    dueDate: payload.dueDate ? new Date(payload.dueDate) : undefined,
  };

  const task = await updateTask(req.user!.userId, id, normalized);
  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found' });
  }

  return res.status(200).json({
    success: true,
    message: 'Task updated',
    data: task,
  });
};

export const deleteTaskHandler = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ success: false, message: 'Task id is required' });
  }

  const task = await deleteTask(req.user!.userId, id);
  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found' });
  }

  return res.status(200).json({ success: true, message: 'Task deleted' });
};
