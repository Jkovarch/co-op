import { useOutletContext } from 'react-router-dom'
import { useTaskStore } from '../store/taskStore'
import { TaskList } from '../components/task/TaskList'
import { HintBanner } from '../components/hints/HintBanner'
import { sortTasksByPriority, getTodayTasks, getOverdueTasks } from '../utils/taskUtils'
import type { Task } from '../types/task'

interface OutletCtx { onEditTask: (t: Task) => void; onAddTask: () => void }

export function TodayView() {
  const { onEditTask, onAddTask } = useOutletContext<OutletCtx>()
  const tasks = useTaskStore(s => s.tasks)

  const overdue = sortTasksByPriority(getOverdueTasks(tasks))
  const today = sortTasksByPriority(getTodayTasks(tasks))

  const hasAnything = overdue.length > 0 || today.length > 0

  return (
    <div className="flex flex-col gap-4 animate-slide-in">
      <HintBanner />

      {overdue.length > 0 && (
        <section>
          <h2 className="text-sm font-bold text-red-500 uppercase tracking-wide mb-2">
            ⏰ Overdue
          </h2>
          <TaskList
            tasks={overdue}
            onEditTask={onEditTask}
          />
        </section>
      )}

      {today.length > 0 && (
        <section>
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wide mb-2">
            ☀️ Today
          </h2>
          <TaskList
            tasks={today}
            onEditTask={onEditTask}
          />
        </section>
      )}

      {!hasAnything && (
        <TaskList
          tasks={[]}
          onEditTask={onEditTask}
          emptyIcon="🎉"
          emptyTitle="All clear for today!"
          emptyMessage="Nothing due — take a breather, or get ahead by adding something new."
          onAddTask={onAddTask}
        />
      )}
    </div>
  )
}
