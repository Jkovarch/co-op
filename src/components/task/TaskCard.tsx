import { useState } from 'react'
import { MoreVertical, Pencil, CalendarClock, Trash2, RotateCcw, RefreshCw } from 'lucide-react'
import type { Task } from '../../types/task'
import { Priority, RecurrenceType, PRIORITY_META } from '../../types/task'
import { useTaskStore } from '../../store/taskStore'
import { PriorityBadge } from './PriorityBadge'
import { CategoryChip } from './CategoryChip'
import { DueDateLabel } from './DueDateLabel'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
}

export function TaskCard({ task, onEdit }: TaskCardProps) {
  const { toggleComplete, deleteTask, postponeToTomorrow } = useTaskStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [completing, setCompleting] = useState(false)

  const borderColor = PRIORITY_META[task.priority].border

  const handleCheck = () => {
    if (task.isComplete) {
      toggleComplete(task.id)
      return
    }
    setCompleting(true)
    setTimeout(() => {
      toggleComplete(task.id)
      setCompleting(false)
    }, 500)
  }

  const handleDelete = () => {
    setMenuOpen(false)
    deleteTask(task.id)
  }

  const handlePostpone = () => {
    setMenuOpen(false)
    postponeToTomorrow(task.id)
  }

  const handleEdit = () => {
    setMenuOpen(false)
    onEdit(task)
  }

  const isRecurring = task.recurrence.type !== RecurrenceType.None

  return (
    <div
      className={`relative bg-white rounded-2xl shadow-sm border-l-4 ${borderColor}
        transition-all duration-150 overflow-hidden
        ${completing ? 'animate-fade-slide-out' : 'animate-slide-in'}
        ${task.isComplete ? 'opacity-60' : ''}`}
    >
      <div className="flex items-start gap-3 p-4">
        {/* Checkbox */}
        <button
          onClick={handleCheck}
          className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200
            ${task.isComplete || completing
              ? 'bg-brand-accent border-brand-accent'
              : 'border-slate-300 hover:border-brand-primary'}`}
          aria-label={task.isComplete ? 'Mark incomplete' : 'Mark complete'}
        >
          {(task.isComplete || completing) && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 12 12">
              <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-semibold text-slate-800 leading-snug mb-1
            ${task.isComplete ? 'line-through text-slate-400' : ''}`}>
            {task.title}
            {isRecurring && (
              <RefreshCw size={11} className="inline ml-1.5 text-violet-400 mb-0.5" />
            )}
            {isRecurring && task.streak > 0 && (
              <span className="ml-1 text-xs text-orange-500 font-bold">🔥{task.streak}</span>
            )}
          </p>

          {task.description && (
            <p className="text-xs text-slate-400 mb-1.5 leading-relaxed">{task.description}</p>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            <CategoryChip category={task.category} />
            {task.priority !== Priority.Low && <PriorityBadge priority={task.priority} />}
            <DueDateLabel task={task} />
            {task.postponedCount > 0 && (
              <span className="text-xs text-slate-300 flex items-center gap-0.5">
                <RotateCcw size={10} /> {task.postponedCount}
              </span>
            )}
          </div>
        </div>

        {/* Menu button */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 transition-colors"
            aria-label="Task actions"
          >
            <MoreVertical size={16} />
          </button>

          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-8 z-20 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 min-w-[160px] animate-bounce-in">
                <MenuItem icon={<Pencil size={14} />} label="Edit" onClick={handleEdit} />
                <MenuItem icon={<CalendarClock size={14} />} label="Postpone to tomorrow" onClick={handlePostpone} />
                <div className="h-px bg-slate-100 my-1" />
                <MenuItem icon={<Trash2 size={14} />} label="Delete" onClick={handleDelete} danger />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function MenuItem({ icon, label, onClick, danger = false }: {
  icon: React.ReactNode
  label: string
  onClick: () => void
  danger?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-sm hover:bg-slate-50 transition-colors text-left
        ${danger ? 'text-red-500' : 'text-slate-700'}`}
    >
      {icon}
      {label}
    </button>
  )
}
