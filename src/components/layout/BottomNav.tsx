import { NavLink } from 'react-router-dom'
import { Sun, List, Grid3X3, CheckCircle, Plus } from 'lucide-react'

interface BottomNavProps {
  onAddTask: () => void
}

const NAV_ITEMS = [
  { to: '/',           icon: Sun,       label: 'Today' },
  { to: '/all',        icon: List,      label: 'All' },
  { to: '/categories', icon: Grid3X3,   label: 'Categories' },
  { to: '/completed',  icon: CheckCircle, label: 'Done' },
]

export function BottomNav({ onAddTask }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 safe-bottom z-30">
      <div className="flex items-center justify-around px-2 py-2 max-w-lg mx-auto">
        {NAV_ITEMS.slice(0, 2).map(({ to, icon: Icon, label }) => (
          <NavItem key={to} to={to} icon={<Icon size={20} />} label={label} />
        ))}

        {/* FAB */}
        <button
          onClick={onAddTask}
          className="flex-shrink-0 w-14 h-14 rounded-full bg-brand-primary text-white shadow-lg flex items-center justify-center
            hover:bg-violet-600 active:bg-violet-700 transition-all duration-150 active:scale-95 -mt-5"
          aria-label="Add task"
        >
          <Plus size={26} strokeWidth={2.5} />
        </button>

        {NAV_ITEMS.slice(2).map(({ to, icon: Icon, label }) => (
          <NavItem key={to} to={to} icon={<Icon size={20} />} label={label} />
        ))}
      </div>
    </nav>
  )
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors min-w-[56px]
        ${isActive ? 'text-brand-primary' : 'text-slate-400 hover:text-slate-600'}`
      }
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </NavLink>
  )
}
