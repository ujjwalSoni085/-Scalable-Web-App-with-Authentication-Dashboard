import dayjs from 'dayjs';
import { Pencil, Trash } from 'lucide-react';
import type { Task } from '../types';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { EmptyState } from '../../../components/feedback/EmptyState';
import { Loader } from '../../../components/feedback/Loader';

type TaskTableProps = {
  tasks: Task[];
  loading: boolean;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
};

const statusColor: Record<Task['status'], 'info' | 'warning' | 'success'> = {
  todo: 'info',
  in_progress: 'warning',
  done: 'success',
};

const priorityLabel: Record<Task['priority'], string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export const TaskTable = ({ tasks, loading, onEdit, onDelete }: TaskTableProps) => {
  if (loading) {
    return <Loader />;
  }

  if (tasks.length === 0) {
    return (
      <EmptyState
        title="No tasks yet"
        description="Track your work by creating tasks with due dates and owners."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800">
      <table className="min-w-full divide-y divide-slate-800 bg-slate-950/40 text-sm text-slate-300">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wider text-slate-400">
            <th className="px-6 py-4">Task</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Priority</th>
            <th className="px-6 py-4">Due</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-900">
          {tasks.map((task) => (
            <tr key={task._id} className="hover:bg-slate-900/40">
              <td className="px-6 py-4">
                <p className="font-semibold text-white">{task.title}</p>
                {task.description && <p className="text-xs text-slate-400">{task.description}</p>}
              </td>
              <td className="px-6 py-4">
                <Badge variant={statusColor[task.status]}>
                  {task.status.replace('_', ' ')}
                </Badge>
              </td>
              <td className="px-6 py-4">
                <p className="font-semibold text-slate-100">{priorityLabel[task.priority]}</p>
              </td>
              <td className="px-6 py-4 text-slate-300">
                {task.dueDate ? dayjs(task.dueDate).format('MMM D, YYYY') : 'No due date'}
              </td>
              <td className="px-6 py-4">
                <div className="flex justify-end gap-3">
                  <Button
                    type="button"
                    variant="ghost"
                    className="gap-2 border border-slate-800"
                    onClick={() => onEdit(task)}
                  >
                    <Pencil className="h-4 w-4" />
                    Edit
                  </Button>
                  <Button type="button" variant="danger" className="gap-2" onClick={() => onDelete(task)}>
                    <Trash className="h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

