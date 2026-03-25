import type { Task } from '../../types/task'
import { TaskCard } from './TaskCard'
import { EmptyState } from '../ui/EmptyState'

interface TaskListProps {
  tasks: Task[]
  onEditTask: (task: Task) => void
  emptyIcon?: string
  emptyTitle?: string
  emptyMessage?: string
  onAddTask?: () => void
}

export function TaskList({
  tasks,
  onEditTask,
  emptyIcon = '🎉',
  emptyTitle = 'All clear!',
  emptyMessage = 'Nothing here right now.',
  onAddTask,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <EmptyState
        icon={emptyIcon}
        title={emptyTitle}
        message={emptyMessage}
        action={onAddTask ? { label: '+ Add a task', onClick: onAddTask } : undefined}
      />
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} onEdit={onEditTask} />
      ))}
    </div>
  )
}
