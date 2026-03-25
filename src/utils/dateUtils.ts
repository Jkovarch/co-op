import { format, isToday, isTomorrow, isPast, parseISO, startOfDay } from 'date-fns'
import type { Task } from '../types/task'

export function isOverdue(task: Task): boolean {
  if (!task.dueDate || task.isComplete) return false
  const due = parseISO(task.dueDate)
  return isPast(startOfDay(due)) && !isToday(due)
}

export function isDueToday(task: Task): boolean {
  if (!task.dueDate) return false
  return isToday(parseISO(task.dueDate))
}

export function isDueTomorrow(task: Task): boolean {
  if (!task.dueDate) return false
  return isTomorrow(parseISO(task.dueDate))
}

export function formatDueLabel(task: Task): string {
  if (!task.dueDate) return ''
  const due = parseISO(task.dueDate)
  if (isOverdue(task)) return 'Overdue'
  if (isToday(due)) return 'Today'
  if (isTomorrow(due)) return 'Tomorrow'
  return format(due, 'EEE d MMM')
}

export function todayString(): string {
  return format(new Date(), 'yyyy-MM-dd')
}

export function tomorrowString(): string {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return format(d, 'yyyy-MM-dd')
}

export function addDays(dateStr: string, days: number): string {
  const d = parseISO(dateStr)
  d.setDate(d.getDate() + days)
  return format(d, 'yyyy-MM-dd')
}

export function addWeeks(dateStr: string, weeks: number): string {
  return addDays(dateStr, weeks * 7)
}
