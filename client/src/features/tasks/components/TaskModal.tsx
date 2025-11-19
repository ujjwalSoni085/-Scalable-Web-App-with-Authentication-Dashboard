import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Task, TaskPayload } from '../types';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import { Select } from '../../../components/ui/Select';
import { Button } from '../../../components/ui/Button';

const statusValues = ['todo', 'in_progress', 'done'] as const;
const priorityValues = ['low', 'medium', 'high'] as const;

const schema = z.object({
  title: z.string().min(3, 'Title should have at least 3 characters'),
  description: z.string().max(500).optional().or(z.literal('')),
  status: z.enum(statusValues),
  priority: z.enum(priorityValues),
  dueDate: z.string().optional().or(z.literal('')),
  tags: z.string().optional().or(z.literal('')),
});

type FormValues = z.infer<typeof schema>;

type TaskModalProps = {
  open: boolean;
  mode: 'create' | 'update';
  initialTask?: Task | null;
  onClose: () => void;
  onSubmit: (payload: TaskPayload) => Promise<void>;
};

export const TaskModal = ({ open, mode, initialTask, onClose, onSubmit }: TaskModalProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: initialTask?.title ?? '',
      description: initialTask?.description ?? '',
      status: initialTask?.status ?? 'todo',
      priority: initialTask?.priority ?? 'medium',
      dueDate: initialTask?.dueDate?.slice(0, 10) ?? '',
      tags: initialTask?.tags?.join(', ') ?? '',
    },
  });

  useEffect(() => {
    reset({
      title: initialTask?.title ?? '',
      description: initialTask?.description ?? '',
      status: initialTask?.status ?? 'todo',
      priority: initialTask?.priority ?? 'medium',
      dueDate: initialTask?.dueDate?.slice(0, 10) ?? '',
      tags: initialTask?.tags?.join(', ') ?? '',
    });
  }, [initialTask, reset, open]);

  if (!open) return null;

  const submitHandler = async (values: FormValues) => {
    const payload: TaskPayload = {
      title: values.title,
      description: values.description || undefined,
      status: values.status,
      priority: values.priority,
      dueDate: values.dueDate || undefined,
      tags: values.tags ? values.tags.split(',').map((tag) => tag.trim()).filter(Boolean) : [],
    };
    await onSubmit(payload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4">
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-white">
            {mode === 'create' ? 'Create a task' : 'Update task'}
          </h3>
          <p className="text-sm text-slate-400">Track progress, priority, and due dates.</p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit(submitHandler)} noValidate>
          <Input label="Title" {...register('title')} error={errors.title?.message} />
          <Textarea label="Description" rows={3} {...register('description')} error={errors.description?.message} />
          <div className="grid gap-4 md:grid-cols-2">
            <Select label="Status" {...register('status')} error={errors.status?.message}>
              <option value="todo">Todo</option>
              <option value="in_progress">In progress</option>
              <option value="done">Done</option>
            </Select>
            <Select label="Priority" {...register('priority')} error={errors.priority?.message}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </Select>
          </div>
          <Input label="Due date" type="date" {...register('dueDate')} error={errors.dueDate?.message} />
          <Input
            label="Tags"
            placeholder="design, backend"
            {...register('tags')}
            error={errors.tags?.message}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmitting}>
              {mode === 'create' ? 'Create task' : 'Save changes'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

