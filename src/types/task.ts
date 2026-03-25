export type TaskId = string

export enum Category {
  DailyRoutines = 'daily_routines',
  Work = 'work',
  Household = 'household',
  Shopping = 'shopping',
  Personal = 'personal',
}

export enum Priority {
  High = 'high',
  Medium = 'medium',
  Low = 'low',
}

export enum RecurrenceType {
  None = 'none',
  Daily = 'daily',
  Weekly = 'weekly',
}

export interface RecurrenceConfig {
  type: RecurrenceType
  daysOfWeek?: number[] // 0=Sun..6=Sat, used when type=Weekly
}

export interface Task {
  id: TaskId
  title: string
  description?: string
  category: Category
  priority: Priority
  recurrence: RecurrenceConfig
  dueDate?: string  // YYYY-MM-DD
  dueTime?: string  // HH:mm
  isComplete: boolean
  completedAt?: string  // ISO datetime
  createdAt: string
  updatedAt: string
  postponedCount: number
  streak: number
}

export type TaskDraft = Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completedAt' | 'postponedCount' | 'streak' | 'isComplete'>

// UI metadata
export const CATEGORY_META: Record<Category, { label: string; color: string; bg: string; emoji: string }> = {
  [Category.DailyRoutines]: { label: 'Daily Routines', color: 'text-sky-700',     bg: 'bg-sky-100',     emoji: '☀️' },
  [Category.Work]:          { label: 'Work',           color: 'text-violet-700',  bg: 'bg-violet-100',  emoji: '💼' },
  [Category.Household]:     { label: 'Household',      color: 'text-emerald-700', bg: 'bg-emerald-100', emoji: '🏠' },
  [Category.Shopping]:      { label: 'Shopping',       color: 'text-amber-700',   bg: 'bg-amber-100',   emoji: '🛒' },
  [Category.Personal]:      { label: 'Personal',       color: 'text-pink-700',    bg: 'bg-pink-100',    emoji: '🌟' },
}

export const PRIORITY_META: Record<Priority, { label: string; badge: string; border: string; emoji: string }> = {
  [Priority.High]:   { label: 'High',   badge: 'bg-red-500 text-white',          border: 'border-l-red-500',    emoji: '🔥' },
  [Priority.Medium]: { label: 'Medium', badge: 'bg-yellow-400 text-yellow-900',  border: 'border-l-yellow-400', emoji: '•' },
  [Priority.Low]:    { label: 'Low',    badge: 'bg-green-400 text-green-900',    border: 'border-l-green-400',  emoji: '' },
}

export const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
