import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { useTaskStore } from '../store/taskStore'
import { TaskList } from '../components/task/TaskList'
import { Category, CATEGORY_META } from '../types/task'
import { sortTasksByPriority, getTasksByCategory } from '../utils/taskUtils'
import type { Task } from '../types/task'
import { ChevronDown, ChevronRight } from 'lucide-react'

interface OutletCtx { onEditTask: (t: Task) => void; onAddTask: () => void }

export function CategoryView() {
  const { onEditTask, onAddTask } = useOutletContext<OutletCtx>()
  const tasks = useTaskStore(s => s.tasks)
  const activeTasks = tasks.filter(t => !t.isComplete)

  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    Object.fromEntries(Object.values(Category).map(c => [c, true]))
  )

  const toggle = (c: Category) => setExpanded(prev => ({ ...prev, [c]: !prev[c] }))

  return (
    <div className="flex flex-col gap-3 animate-slide-in">
      <h2 className="text-xl font-black text-slate-800">By category</h2>

      {Object.values(Category).map(cat => {
        const catTasks = sortTasksByPriority(getTasksByCategory(activeTasks, cat))
        const meta = CATEGORY_META[cat]
        const isOpen = expanded[cat]

        return (
          <div key={cat} className={`rounded-2xl overflow-hidden border border-slate-100 ${meta.bg}`}>
            <button
              onClick={() => toggle(cat)}
              className="w-full flex items-center justify-between px-4 py-3"
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{meta.emoji}</span>
                <span className={`font-bold ${meta.color}`}>{meta.label}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full bg-white/70 ${meta.color} font-semibold`}>
                  {catTasks.length}
                </span>
              </div>
              {isOpen ? <ChevronDown size={16} className={meta.color} /> : <ChevronRight size={16} className={meta.color} />}
            </button>

            {isOpen && (
              <div className="px-3 pb-3">
                <TaskList
                  tasks={catTasks}
                  onEditTask={onEditTask}
                  emptyIcon={meta.emoji}
                  emptyTitle={`${meta.label} is clear!`}
                  emptyMessage="Nothing here — tap + to add a task in this category."
                  onAddTask={onAddTask}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
