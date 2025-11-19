import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/auth-store';
import { Loader } from '../../components/feedback/Loader';

const AuthLayout = () => {
  const { token, hydrated } = useAuthStore();

  if (!hydrated) {
    return <Loader />;
  }

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.12),_transparent_55%)]" />
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-slate-800/60 bg-slate-900/60 p-8 shadow-2xl backdrop-blur transition-all">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;

