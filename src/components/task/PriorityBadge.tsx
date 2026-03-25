import { Priority, PRIORITY_META } from '../../types/task'

export function PriorityBadge({ priority }: { priority: Priority }) {
  const meta = PRIORITY_META[priority]
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${meta.badge}`}>
      {meta.emoji && <span className="mr-0.5">{meta.emoji}</span>}
      {meta.label}
    </span>
  )
}
