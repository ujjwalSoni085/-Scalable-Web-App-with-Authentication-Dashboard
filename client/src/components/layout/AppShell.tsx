import { LogOut, Menu } from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuthStore } from '../../store/auth-store';
import { logoutRequest } from '../../features/auth/api';
import { Button } from '../ui/Button';

type AppShellProps = {
  children: ReactNode;
};

export const AppShell = ({ children }: AppShellProps) => {
  const { user, logout } = useAuthStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutRequest();
    } catch (error) {
      console.warn('Logout failed, clearing local session only.', error);
    } finally {
      logout();
      navigate('/login');
      toast.success('You have logged out');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-900/80 bg-slate-900/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-lg border border-slate-800/60 p-2 lg:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <Menu className="h-5 w-5 text-slate-300" />
            </button>
            <Link to="/dashboard" className="text-lg font-bold text-white">
              NovaBoard
            </Link>
            <span className="hidden rounded-full border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-200 lg:inline-flex">
              Secure Workspace
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right text-sm leading-tight">
              <p className="font-semibold text-white">{user?.name}</p>
              <p className="text-slate-400 text-xs">{user?.email}</p>
            </div>
            <Button
              type="button"
              variant="ghost"
              onClick={handleLogout}
              className="gap-2 border border-slate-800"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-slate-900/60 bg-slate-950/90 px-4 py-3 lg:hidden">
            <Link to="/dashboard" className="block rounded-lg px-3 py-2 text-sm font-semibold text-white">
              Dashboard
            </Link>
          </nav>
        )}
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-10">{children}</main>
    </div>
  );
};

