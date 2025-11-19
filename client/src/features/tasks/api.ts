import api from '../../libs/api-client';
import type { PaginatedTasks, Task, TaskFilters, TaskPayload } from './types';

export const listTasksRequest = async (filters: TaskFilters = {}) => {
  const { data } = await api.get<{ data: PaginatedTasks }>('/tasks', {
    params: filters,
  });
  return data.data;
};

export const createTaskRequest = async (payload: TaskPayload) => {
  const { data } = await api.post<{ data: Task }>('/tasks', payload);
  return data.data;
};

export const updateTaskRequest = async (id: string, payload: TaskPayload) => {
  const { data } = await api.patch<{ data: Task }>(`/tasks/${id}`, payload);
  return data.data;
};

export const deleteTaskRequest = async (id: string) =>
  api.delete<{ message: string }>(`/tasks/${id}`);

