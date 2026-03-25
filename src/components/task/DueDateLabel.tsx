import { Clock } from 'lucide-react'
import type { Task } from '../../types/task'
import { formatDueLabel, isOverdue, isDueToday } from '../../utils/dateUtils'

export function DueDateLabel({ task }: { task: Task }) {
  if (!task.dueDate) return null
  const label = formatDueLabel(task)
  const overdue = isOverdue(task)
  const today = isDueToday(task)

  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium
      ${overdue ? 'text-red-600' : today ? 'text-violet-600' : 'text-slate-400'}`}>
      <Clock size={11} />
      {label}
      {task.dueTime && ` · ${task.dueTime}`}
    </span>
  )
}
