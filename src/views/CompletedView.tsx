import { useOutletContext } from 'react-router-dom'
import { useTaskStore } from '../store/taskStore'
import { TaskList } from '../components/task/TaskList'
import { getCompletedTasks } from '../utils/taskUtils'
import { Button } from '../components/ui/Button'
import type { Task } from '../types/task'

interface OutletCtx { onEditTask: (t: Task) => void; onAddTask: () => void }

export function CompletedView() {
  const { onEditTask } = useOutletContext<OutletCtx>()
  const tasks = useTaskStore(s => s.tasks)
  const clearCompleted = useTaskStore(s => s.clearCompleted)

  const completed = getCompletedTasks(tasks)
    .slice()
    .sort((a, b) => (b.completedAt ?? '').localeCompare(a.completedAt ?? ''))

  return (
    <div className="flex flex-col gap-4 animate-slide-in">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-slate-800">Completed</h2>
        {completed.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearCompleted}
            className="text-red-400 hover:text-red-600 hover:bg-red-50"
          >
            Clear all
          </Button>
        )}
      </div>

      {completed.length > 0 && (
        <div className="bg-green-50 rounded-2xl px-4 py-3 text-sm text-green-700 font-medium">
          🏆 You've completed {completed.length} task{completed.length !== 1 ? 's' : ''}. Keep it up!
        </div>
      )}

      <TaskList
        tasks={completed}
        onEditTask={onEditTask}
        emptyIcon="📝"
        emptyTitle="Nothing completed yet"
        emptyMessage="Tick off your first task to see it here — every small win counts!"
      />
    </div>
  )
}
