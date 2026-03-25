import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Category, Priority, RecurrenceType, CATEGORY_META, PRIORITY_META, DAY_NAMES } from '../../types/task'
import type { Task, TaskDraft } from '../../types/task'
import { TextField, TextArea } from '../ui/TextField'
import { SelectField } from '../ui/SelectField'
import { Button } from '../ui/Button'
import { todayString } from '../../utils/dateUtils'

interface TaskFormProps {
  initialTask?: Task
  onSubmit: (draft: TaskDraft) => void
  onCancel: () => void
}

const CATEGORY_OPTIONS = Object.values(Category).map(c => ({
  value: c,
  label: `${CATEGORY_META[c].emoji} ${CATEGORY_META[c].label}`,
}))

const PRIORITY_OPTIONS = Object.values(Priority).map(p => ({
  value: p,
  label: `${PRIORITY_META[p].emoji || ''} ${PRIORITY_META[p].label}`.trim(),
}))

const RECURRENCE_OPTIONS = [
  { value: RecurrenceType.None,   label: 'One-off (no repeat)' },
  { value: RecurrenceType.Daily,  label: 'Every day' },
  { value: RecurrenceType.Weekly, label: 'Weekly (pick days)' },
]

export function TaskForm({ initialTask, onSubmit, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState(initialTask?.title ?? '')
  const [description, setDescription] = useState(initialTask?.description ?? '')
  const [category, setCategory] = useState<Category>(initialTask?.category ?? Category.DailyRoutines)
  const [priority, setPriority] = useState<Priority>(initialTask?.priority ?? Priority.Medium)
  const [dueDate, setDueDate] = useState(initialTask?.dueDate ?? todayString())
  const [dueTime, setDueTime] = useState(initialTask?.dueTime ?? '')
  const [recurrence, setRecurrence] = useState<RecurrenceType>(initialTask?.recurrence.type ?? RecurrenceType.None)
  const [weekDays, setWeekDays] = useState<number[]>(initialTask?.recurrence.daysOfWeek ?? [])
  const [showNotes, setShowNotes] = useState(!!initialTask?.description)
  const [error, setError] = useState('')

  const toggleDay = (d: number) => {
    setWeekDays(prev =>
      prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]
    )
  }

  const handleSubmit = () => {
    if (!title.trim()) {
      setError('Please enter a task name')
      return
    }
    const draft: TaskDraft = {
      title: title.trim(),
      description: description.trim() || undefined,
      category,
      priority,
      dueDate: dueDate || undefined,
      dueTime: dueTime || undefined,
      recurrence: {
        type: recurrence,
        daysOfWeek: recurrence === RecurrenceType.Weekly ? weekDays : undefined,
      },
    }
    onSubmit(draft)
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Title */}
      <TextField
        label="What needs to be done?"
        placeholder="e.g. Take medication, Buy groceries..."
        value={title}
        onChange={e => { setTitle(e.target.value); setError('') }}
        error={error}
        autoFocus
      />

      {/* Category + Priority side by side */}
      <div className="grid grid-cols-2 gap-3">
        <SelectField
          label="Category"
          options={CATEGORY_OPTIONS}
          value={category}
          onChange={e => setCategory(e.target.value as Category)}
        />
        <SelectField
          label="Priority"
          options={PRIORITY_OPTIONS}
          value={priority}
          onChange={e => setPriority(e.target.value as Priority)}
        />
      </div>

      {/* Due date + time */}
      <div className="grid grid-cols-2 gap-3">
        <TextField
          label="Due date"
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
        />
        <TextField
          label="Time (optional)"
          type="time"
          value={dueTime}
          onChange={e => setDueTime(e.target.value)}
        />
      </div>

      {/* Recurrence */}
      <SelectField
        label="Repeat"
        options={RECURRENCE_OPTIONS}
        value={recurrence}
        onChange={e => setRecurrence(e.target.value as RecurrenceType)}
        hint="Daily tasks keep coming back — great for routines!"
      />

      {recurrence === RecurrenceType.Weekly && (
        <div>
          <p className="text-sm font-medium text-slate-700 mb-2">Which days?</p>
          <div className="flex gap-2 flex-wrap">
            {DAY_NAMES.map((name, i) => (
              <button
                key={i}
                type="button"
                onClick={() => toggleDay(i)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors
                  ${weekDays.includes(i)
                    ? 'bg-brand-primary text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Notes toggle */}
      <button
        type="button"
        onClick={() => setShowNotes(v => !v)}
        className="flex items-center gap-1 text-sm text-slate-400 hover:text-slate-600 transition-colors w-fit"
      >
        {showNotes ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        {showNotes ? 'Hide notes' : 'Add notes (optional)'}
      </button>

      {showNotes && (
        <TextArea
          label="Notes"
          placeholder="Any extra details..."
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-1">
        <Button variant="secondary" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
        <Button onClick={handleSubmit} className="flex-1">
          {initialTask ? 'Save changes' : 'Add task'}
        </Button>
      </div>
    </div>
  )
}
