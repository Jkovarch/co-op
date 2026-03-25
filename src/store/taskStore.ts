import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Category, Priority, RecurrenceType } from '../types/task'
import type { Task, TaskDraft, TaskId } from '../types/task'
import { getNextDueDate } from '../utils/recurrenceUtils'
import { todayString } from '../utils/dateUtils'

interface TaskStore {
  tasks: Task[]
  // Daily completion streak (days in a row all due tasks were completed)
  streak: number
  lastCompletedDate: string | null
  addTask: (draft: TaskDraft) => void
  updateTask: (id: TaskId, changes: Partial<TaskDraft>) => void
  deleteTask: (id: TaskId) => void
  toggleComplete: (id: TaskId) => void
  postponeTask: (id: TaskId, newDueDate: string) => void
  postponeToTomorrow: (id: TaskId) => void
  clearCompleted: () => void
}

function makeId(): TaskId {
  return crypto.randomUUID()
}

const SEED_TASKS: Task[] = [
  {
    id: makeId(),
    title: 'Morning check-in with partner',
    description: 'Quick 5 min chat about the day ahead',
    category: Category.DailyRoutines,
    priority: Priority.High,
    recurrence: { type: RecurrenceType.Daily },
    dueDate: todayString(),
    isComplete: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    postponedCount: 0,
    streak: 0,
  },
  {
    id: makeId(),
    title: 'Wash the dishes',
    category: Category.Household,
    priority: Priority.Medium,
    recurrence: { type: RecurrenceType.None },
    dueDate: todayString(),
    isComplete: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    postponedCount: 0,
    streak: 0,
  },
  {
    id: makeId(),
    title: 'Take medication',
    category: Category.DailyRoutines,
    priority: Priority.High,
    recurrence: { type: RecurrenceType.Daily },
    dueDate: todayString(),
    isComplete: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    postponedCount: 0,
    streak: 0,
  },
  {
    id: makeId(),
    title: 'Buy groceries',
    description: 'Milk, bread, eggs, fruit',
    category: Category.Shopping,
    priority: Priority.Medium,
    recurrence: { type: RecurrenceType.None },
    dueDate: todayString(),
    isComplete: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    postponedCount: 0,
    streak: 0,
  },
  {
    id: makeId(),
    title: 'Weekly house tidy',
    category: Category.Household,
    priority: Priority.Low,
    recurrence: { type: RecurrenceType.Weekly, daysOfWeek: [6] }, // Saturday
    dueDate: todayString(),
    isComplete: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    postponedCount: 0,
    streak: 2,
  },
]

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: SEED_TASKS,
      streak: 0,
      lastCompletedDate: null,

      addTask: (draft) => {
        const now = new Date().toISOString()
        const task: Task = {
          ...draft,
          id: makeId(),
          isComplete: false,
          postponedCount: 0,
          streak: 0,
          createdAt: now,
          updatedAt: now,
        }
        set(s => ({ tasks: [...s.tasks, task] }))
      },

      updateTask: (id, changes) => {
        set(s => ({
          tasks: s.tasks.map(t =>
            t.id === id
              ? { ...t, ...changes, updatedAt: new Date().toISOString() }
              : t
          ),
        }))
      },

      deleteTask: (id) => {
        set(s => ({ tasks: s.tasks.filter(t => t.id !== id) }))
      },

      toggleComplete: (id) => {
        const { tasks } = get()
        const task = tasks.find(t => t.id === id)
        if (!task) return

        const now = new Date().toISOString()

        if (task.isComplete) {
          // Un-complete
          set(s => ({
            tasks: s.tasks.map(t =>
              t.id === id
                ? { ...t, isComplete: false, completedAt: undefined, updatedAt: now }
                : t
            ),
          }))
          return
        }

        // Complete — if recurring, advance due date instead of marking complete
        if (task.recurrence.type !== RecurrenceType.None) {
          const nextDue = getNextDueDate(task)
          set(s => ({
            tasks: s.tasks.map(t =>
              t.id === id
                ? {
                    ...t,
                    dueDate: nextDue,
                    isComplete: false,
                    completedAt: now,
                    streak: t.streak + 1,
                    updatedAt: now,
                  }
                : t
            ),
          }))
        } else {
          set(s => ({
            tasks: s.tasks.map(t =>
              t.id === id
                ? { ...t, isComplete: true, completedAt: now, updatedAt: now }
                : t
            ),
          }))
        }

        // Update overall streak
        const today = todayString()
        const { lastCompletedDate, streak } = get()
        if (lastCompletedDate === today) {
          // Already counted today
        } else if (lastCompletedDate === (() => {
          const d = new Date(); d.setDate(d.getDate() - 1); return d.toISOString().split('T')[0]
        })()) {
          set({ streak: streak + 1, lastCompletedDate: today })
        } else {
          set({ streak: 1, lastCompletedDate: today })
        }
      },

      postponeTask: (id, newDueDate) => {
        set(s => ({
          tasks: s.tasks.map(t =>
            t.id === id
              ? { ...t, dueDate: newDueDate, postponedCount: t.postponedCount + 1, updatedAt: new Date().toISOString() }
              : t
          ),
        }))
      },

      postponeToTomorrow: (id) => {
        const d = new Date()
        d.setDate(d.getDate() + 1)
        const tomorrow = d.toISOString().split('T')[0]
        get().postponeTask(id, tomorrow)
      },

      clearCompleted: () => {
        set(s => ({ tasks: s.tasks.filter(t => !t.isComplete) }))
      },
    }),
    {
      name: 'co-op-tasks',
      version: 1,
    }
  )
)
