import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { ChevronRightIcon, LogoutIcon } from '../ui/Icons';

export default function TopBar({ title, back }) {
  const { user, logout } = useAuthStore();

  return (
    <header
      className="sticky top-0 z-10 mx-6 mt-4 flex h-16 items-center justify-between rounded-3xl border border-white/70 bg-white/75 px-6 shadow-[0_14px_30px_rgba(31,42,97,0.14)] backdrop-blur-xl"
    >
      {/* Left: breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        {back && (
          <>
            <Link
              to={back}
              className="text-text-secondary transition-colors hover:text-text-primary"
            >
              ←
            </Link>
            <ChevronRightIcon className="w-3 h-3 text-text-tertiary" />
          </>
        )}
        <h1 className="font-display text-base font-semibold text-text-primary">
          {title}
        </h1>
      </div>

      {/* Right: user + logout */}
      <div className="flex items-center gap-4">
        {user && (
          <span className="rounded-xl border border-teal-100 bg-teal-50/80 px-2.5 py-1 text-xs font-mono text-teal-700">
            {user.email}
          </span>
        )}
        <button
          onClick={logout}
          className="btn-secondary px-3 py-1.5 text-xs"
        >
          <LogoutIcon className="w-3.5 h-3.5" />
          Log out
        </button>
      </div>
    </header>
  );
}
