import type { ChangeEvent } from 'react';
import type { TaskFilters } from '../types';
import { Button } from '../../../components/ui/Button';

type TaskFiltersProps = {
  value: TaskFilters;
  onChange: (next: Partial<TaskFilters>) => void;
  onReset: () => void;
};

const statuses = [
  { label: 'All statuses', value: '' },
  { label: 'Todo', value: 'todo' },
  { label: 'In progress', value: 'in_progress' },
  { label: 'Done', value: 'done' },
];

const priorities = [
  { label: 'All priorities', value: '' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' },
];

export const TaskFiltersBar = ({ value, onChange, onReset }: TaskFiltersProps) => {
  const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
    onChange({ [event.target.name]: event.target.value, page: 1 });
  };

  const handleSelect = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange({ [event.target.name]: event.target.value, page: 1 });
  };

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-4 lg:flex-row lg:items-end">
      <label className="flex flex-1 flex-col text-sm font-medium text-slate-200">
        Search
        <input
          name="search"
          value={value.search ?? ''}
          onChange={handleInput}
          placeholder="Find by title..."
          className="mt-1 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 focus:border-brand focus:outline-none"
        />
      </label>
      <label className="flex flex-col text-sm font-medium text-slate-200">
        Status
        <select
          name="status"
          value={value.status ?? ''}
          onChange={handleSelect}
          className="mt-1 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 focus:border-brand focus:outline-none"
        >
          {statuses.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col text-sm font-medium text-slate-200">
        Priority
        <select
          name="priority"
          value={value.priority ?? ''}
          onChange={handleSelect}
          className="mt-1 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 focus:border-brand focus:outline-none"
        >
          {priorities.map((priority) => (
            <option key={priority.value} value={priority.value}>
              {priority.label}
            </option>
          ))}
        </select>
      </label>
      <div className="flex gap-3">
        <Button type="button" variant="ghost" className="w-full lg:w-auto" onClick={onReset}>
          Reset
        </Button>
      </div>
    </div>
  );
};

