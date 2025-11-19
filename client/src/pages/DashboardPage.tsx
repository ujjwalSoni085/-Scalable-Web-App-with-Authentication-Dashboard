import { useState } from 'react';
import toast from 'react-hot-toast';
import { useProfile } from '../features/profile/hooks/useProfile';
import { ProfileCard } from '../features/profile/components/ProfileCard';
import { useTasksController } from '../features/tasks/hooks/useTasksController';
import type { Task } from '../features/tasks/types';
import { TaskFiltersBar } from '../features/tasks/components/TaskFilters';
import { TaskSummary } from '../features/tasks/components/TaskSummary';
import { TaskTable } from '../features/tasks/components/TaskTable';
import { TaskModal } from '../features/tasks/components/TaskModal';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const DashboardPage = () => {
  const { profile, loading: profileLoading, updateProfile } = useProfile();
  const tasks = useTasksController();
  const [modalMode, setModalMode] = useState<'create' | 'update'>('create');
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openCreateModal = () => {
    setModalMode('create');
    setActiveTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task: Task) => {
    setModalMode('update');
    setActiveTask(task);
    setModalOpen(true);
  };

  const handleDelete = (task: Task) => {
    const confirmed = window.confirm(`Delete "${task.title}"? This action cannot be undone.`);
    if (!confirmed) return;
    tasks
      .deleteTask(task._id)
      .catch(() => toast.error('Failed to delete task'))
      .finally(() => {
        void tasks.refetch();
      });
  };

  const handleTaskSubmit = async (payload: Parameters<typeof tasks.createTask>[0]) => {
    if (modalMode === 'create') {
      await tasks.createTask(payload);
    } else if (activeTask) {
      await tasks.updateTask(activeTask._id, payload);
    }
    await tasks.refetch();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="lg:w-1/3">
          <ProfileCard profile={profile} loading={profileLoading} onSubmit={updateProfile} />
        </div>
        <div className="lg:w-2/3 space-y-4">
          <Card title="Performance" className="h-full">
            <TaskSummary stats={tasks.stats} />
          </Card>
        </div>
      </div>

      <Card
        title="Tasks"
        actions={
          <Button onClick={openCreateModal} className="gap-2">
            + New task
          </Button>
        }
      >
        <div className="space-y-5">
          <TaskFiltersBar value={tasks.filters} onChange={tasks.updateFilters} onReset={tasks.resetFilters} />
          <TaskTable
            tasks={tasks.data.items}
            loading={tasks.loading}
            onEdit={(task) => openEditModal(task)}
            onDelete={handleDelete}
          />
        </div>
      </Card>

      <TaskModal
        open={modalOpen}
        mode={modalMode}
        initialTask={activeTask}
        onClose={() => setModalOpen(false)}
        onSubmit={handleTaskSubmit}
      />
    </div>
  );
};

export default DashboardPage;

