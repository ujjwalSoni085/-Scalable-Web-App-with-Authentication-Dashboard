import { Navigate, Outlet } from 'react-router-dom';
import { AppShell } from '../../components/layout/AppShell';
import { Loader } from '../../components/feedback/Loader';
import { useAuthStore } from '../../store/auth-store';

const ProtectedLayout = () => {
  const { token, hydrated } = useAuthStore();

  if (!hydrated) {
    return <Loader />;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
};

export default ProtectedLayout;

