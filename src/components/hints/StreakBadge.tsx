interface StreakBadgeProps {
  streak: number
}

export function StreakBadge({ streak }: StreakBadgeProps) {
  if (streak === 0) return null
  return (
    <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-600 px-2.5 py-1 rounded-full text-xs font-bold">
      🔥 {streak} day{streak !== 1 ? 's' : ''}
    </span>
  )
}
