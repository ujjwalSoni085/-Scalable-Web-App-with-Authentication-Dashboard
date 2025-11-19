import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-center text-white">
    <p className="text-sm uppercase tracking-widest text-slate-500">Error 404</p>
    <h1 className="mt-4 text-4xl font-bold">We couldn&apos;t find that page</h1>
    <p className="mt-2 max-w-md text-slate-400">Double-check the URL or return to your dashboard to keep working.</p>
    <div className="mt-6 flex gap-4">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white"
      >
        Go home
      </Link>
      <Link to="/login" className="inline-flex items-center rounded-lg px-4 py-2 text-sm font-semibold text-slate-300">
        Back to auth
      </Link>
    </div>
  </div>
);

export default NotFoundPage;

