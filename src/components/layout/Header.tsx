import { StreakBadge } from '../hints/StreakBadge'
import { useTodayStats } from '../../hooks/useTodayStats'

export function Header() {
  const { streak } = useTodayStats()

  return (
    <header className="flex items-center justify-between px-5 pt-5 pb-3">
      <div className="flex items-center gap-2">
        {/* Logo: two overlapping circles */}
        <div className="relative w-9 h-9 flex-shrink-0">
          <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-brand-primary opacity-90" />
          <div className="absolute left-3 top-0 w-6 h-6 rounded-full bg-brand-secondary opacity-90" />
        </div>
        <div>
          <h1 className="text-xl font-black text-slate-800 leading-none tracking-tight">co-op</h1>
          <p className="text-xs text-slate-400 leading-none">your shared task list</p>
        </div>
      </div>
      <StreakBadge streak={streak} />
    </header>
  )
}
