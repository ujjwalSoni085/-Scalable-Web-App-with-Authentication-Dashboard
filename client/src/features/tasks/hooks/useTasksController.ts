import { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { createTaskRequest, deleteTaskRequest, listTasksRequest, updateTaskRequest } from '../api';
import type { PaginatedTasks, TaskFilters, TaskPayload } from '../types';

const initialFilters: TaskFilters = {
  search: '',
  status: '',
  priority: '',
  page: 1,
  limit: 10,
};

export const useTasksController = () => {
  const [filters, setFilters] = useState<TaskFilters>(initialFilters);
  const [data, setData] = useState<PaginatedTasks>({
    items: [],
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const response = await listTasksRequest(filters);
      setData(response);
    } catch (error) {
      toast.error('Unable to fetch tasks');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  const updateFilters = (next: Partial<TaskFilters>) =>
    setFilters((prev) => ({
      ...prev,
      ...next,
      page: next.page ?? prev.page,
    }));

  const resetFilters = () => setFilters({ ...initialFilters });

  const createTask = async (payload: TaskPayload) => {
    const task = await createTaskRequest(payload);
    toast.success('Task created');
    setData((prev) => ({
      ...prev,
      items: [task, ...prev.items],
      total: prev.total + 1,
    }));
  };

  const updateTask = async (id: string, payload: TaskPayload) => {
    const updated = await updateTaskRequest(id, payload);
    toast.success('Task updated');
    setData((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item._id === id ? updated : item)),
    }));
  };

  const deleteTask = async (id: string) => {
    await deleteTaskRequest(id);
    toast.success('Task deleted');
    setData((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item._id !== id),
      total: prev.total - 1,
    }));
  };

  const stats = useMemo(() => {
    const base = { todo: 0, in_progress: 0, done: 0 };
    data.items.forEach((task) => {
      base[task.status] += 1;
    });
    return base;
  }, [data.items]);

  return {
    loading,
    filters,
    data,
    stats,
    updateFilters,
    resetFilters,
    createTask,
    updateTask,
    deleteTask,
    refetch: fetchTasks,
  };
};

