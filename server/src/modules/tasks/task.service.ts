import { FilterQuery } from 'mongoose';
import Task, { TaskDocument } from './task.model';

interface ListParams {
  owner: string;
  search?: string;
  status?: string;
  priority?: string;
  page?: number;
  limit?: number;
}

export const createTask = (owner: string, payload: Partial<TaskDocument>) =>
  Task.create({ ...payload, owner });

export const updateTask = (owner: string, id: string, payload: Partial<TaskDocument>) =>
  Task.findOneAndUpdate({ _id: id, owner }, payload, {
    new: true,
    runValidators: true,
  });

export const deleteTask = (owner: string, id: string) =>
  Task.findOneAndDelete({ _id: id, owner });

export const findTask = (owner: string, id: string) => Task.findOne({ _id: id, owner });

export const listTasks = async ({
  owner,
  search,
  status,
  priority,
  page = 1,
  limit = 10,
}: ListParams) => {
  const query: FilterQuery<TaskDocument> = { owner };

  if (status) query.status = status;
  if (priority) query.priority = priority;
  if (search) query.title = { $regex: search, $options: 'i' };

  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Task.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Task.countDocuments(query),
  ]);

  return {
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};
