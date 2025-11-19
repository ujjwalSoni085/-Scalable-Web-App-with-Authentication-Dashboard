type TaskSummaryProps = {
  stats: {
    todo: number;
    in_progress: number;
    done: number;
  };
};

const labels = [
  { key: 'todo', label: 'Backlog', color: 'text-sky-300' },
  { key: 'in_progress', label: 'In Progress', color: 'text-amber-300' },
  { key: 'done', label: 'Completed', color: 'text-emerald-300' },
] as const;

export const TaskSummary = ({ stats }: TaskSummaryProps) => (
  <div className="grid gap-4 md:grid-cols-3">
    {labels.map((item) => (
      <div key={item.key} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
        <p className="text-sm text-slate-400">{item.label}</p>
        <p className={`mt-2 text-3xl font-bold ${item.color}`}>{stats[item.key]}</p>
      </div>
    ))}
  </div>
);

