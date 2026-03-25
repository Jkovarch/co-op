import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { useTaskStore } from '../store/taskStore'
import { TaskList } from '../components/task/TaskList'
import { Category, Priority, CATEGORY_META, PRIORITY_META } from '../types/task'
import { sortTasksByPriority } from '../utils/taskUtils'
import type { Task } from '../types/task'

interface OutletCtx { onEditTask: (t: Task) => void; onAddTask: () => void }

const ALL_CATEGORY = '__all__'
const ALL_PRIORITY = '__all__'

export function AllTasksView() {
  const { onEditTask, onAddTask } = useOutletContext<OutletCtx>()
  const tasks = useTaskStore(s => s.tasks)
  const [catFilter, setCatFilter] = useState(ALL_CATEGORY)
  const [priFilter, setPriFilter] = useState(ALL_PRIORITY)

  const activeTasks = tasks.filter(t => !t.isComplete)

  const filtered = sortTasksByPriority(
    activeTasks.filter(t => {
      const catOk = catFilter === ALL_CATEGORY || t.category === catFilter
      const priOk = priFilter === ALL_PRIORITY || t.priority === priFilter
      return catOk && priOk
    })
  )

  return (
    <div className="flex flex-col gap-4 animate-slide-in">
      <div>
        <h2 className="text-xl font-black text-slate-800 mb-3">All tasks</h2>

        {/* Category filter pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
          <FilterPill
            label="All"
            active={catFilter === ALL_CATEGORY}
            onClick={() => setCatFilter(ALL_CATEGORY)}
            color="bg-slate-800 text-white"
            inactiveColor="bg-slate-100 text-slate-600"
          />
          {Object.values(Category).map(c => (
            <FilterPill
              key={c}
              label={`${CATEGORY_META[c].emoji} ${CATEGORY_META[c].label}`}
              active={catFilter === c}
              onClick={() => setCatFilter(c)}
              color={`${CATEGORY_META[c].bg} ${CATEGORY_META[c].color}`}
              inactiveColor="bg-slate-100 text-slate-600"
            />
          ))}
        </div>

        {/* Priority filter pills */}
        <div className="flex gap-2 mt-2">
          <FilterPill
            label="Any priority"
            active={priFilter === ALL_PRIORITY}
            onClick={() => setPriFilter(ALL_PRIORITY)}
            color="bg-slate-800 text-white"
            inactiveColor="bg-slate-100 text-slate-600"
          />
          {Object.values(Priority).map(p => (
            <FilterPill
              key={p}
              label={PRIORITY_META[p].label}
              active={priFilter === p}
              onClick={() => setPriFilter(p)}
              color={PRIORITY_META[p].badge}
              inactiveColor="bg-slate-100 text-slate-600"
            />
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-400">
        {filtered.length} task{filtered.length !== 1 ? 's' : ''}
      </p>

      <TaskList
        tasks={filtered}
        onEditTask={onEditTask}
        emptyIcon="🔍"
        emptyTitle="No tasks found"
        emptyMessage="Try a different filter, or add a new task!"
        onAddTask={onAddTask}
      />
    </div>
  )
}

function FilterPill({ label, active, onClick, color, inactiveColor }: {
  label: string
  active: boolean
  onClick: () => void
  color: string
  inactiveColor: string
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all
        ${active ? color : inactiveColor}`}
    >
      {label}
    </button>
  )
}
