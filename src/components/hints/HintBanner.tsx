import { useTodayStats } from '../../hooks/useTodayStats'

export function HintBanner() {
  const { dueToday, overdueCount, allDoneToday, totalDueToday } = useTodayStats()

  const { emoji, message, bg } = getMessage({ dueToday, overdueCount, allDoneToday, totalDueToday })

  return (
    <div className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-sm font-medium ${bg}`}>
      <span className="text-xl">{emoji}</span>
      <span>{message}</span>
    </div>
  )
}

function getMessage({
  dueToday,
  overdueCount,
  allDoneToday,
  totalDueToday,
}: {
  dueToday: number
  overdueCount: number
  allDoneToday: boolean
  totalDueToday: number
}) {
  if (allDoneToday && totalDueToday > 0) {
    return {
      emoji: '🎉',
      message: "Amazing! All done for today — you've absolutely smashed it!",
      bg: 'bg-green-50 text-green-700',
    }
  }
  if (overdueCount > 0 && dueToday === 0) {
    return {
      emoji: '⏰',
      message: `${overdueCount} overdue task${overdueCount > 1 ? 's' : ''} waiting — let's tackle them and feel great!`,
      bg: 'bg-red-50 text-red-700',
    }
  }
  if (overdueCount > 0) {
    return {
      emoji: '⚡',
      message: `${overdueCount} overdue + ${dueToday} due today — start with the most important one!`,
      bg: 'bg-amber-50 text-amber-700',
    }
  }
  if (dueToday === 0) {
    return {
      emoji: '🌟',
      message: "Nothing scheduled today — enjoy the breathing room, or add a new task!",
      bg: 'bg-violet-50 text-violet-700',
    }
  }
  if (dueToday === 1) {
    return {
      emoji: '✨',
      message: "Just one task today — you can totally do this!",
      bg: 'bg-sky-50 text-sky-700',
    }
  }
  if (dueToday <= 3) {
    return {
      emoji: '💪',
      message: `${dueToday} tasks today — a great manageable list. You've got this!`,
      bg: 'bg-sky-50 text-sky-700',
    }
  }
  return {
    emoji: '🗓️',
    message: `${dueToday} tasks today. Pick the most important one and start there!`,
    bg: 'bg-indigo-50 text-indigo-700',
  }
}
