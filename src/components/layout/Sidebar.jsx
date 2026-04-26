import { NavLink } from 'react-router-dom';
import { GridIcon, PlusIcon, UsersIcon } from '../ui/Icons';

const NAV = [
  { to: '/', label: 'Dashboard', icon: GridIcon },
  { to: '/jobs/new', label: 'New job', icon: PlusIcon },
  { to: '/candidates', label: 'Candidates', icon: UsersIcon },
];

export default function Sidebar() {
  return (
    <aside className="h-full w-[250px] shrink-0 border-r border-cyan-200/15 bg-gradient-to-b from-[#06232A] via-[#0A2F38] to-[#0F3F4B] text-white shadow-[0_24px_46px_rgba(3,20,24,0.45)]">
      <div className="border-b border-cyan-100/15 px-6 py-7">
        <p className="text-[11px] uppercase tracking-[0.18em] text-cyan-100/75">
          Recruitment OS
        </p>
        <div className="mt-1 flex items-center gap-2">
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Talent Agent
          </span>
          <span className="rounded-md border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/85">
            AI
          </span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200
              ${
                isActive
                  ? 'bg-gradient-to-r from-teal-500/45 via-cyan-500/45 to-emerald-500/35 text-white font-medium shadow-[0_10px_20px_rgba(6,182,212,0.35)]'
                  : 'text-cyan-100/80 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0 transition-transform group-hover:scale-105" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
