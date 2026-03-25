import { RecurrenceType } from '../types/task'
import type { Task } from '../types/task'
import { addDays, addWeeks, todayString } from './dateUtils'
import { parseISO, format } from 'date-fns'

export function getNextDueDate(task: Task): string {
  const { recurrence, dueDate } = task
  const base = dueDate ?? todayString()

  if (recurrence.type === RecurrenceType.Daily) {
    return addDays(base, 1)
  }

  if (recurrence.type === RecurrenceType.Weekly) {
    const days = recurrence.daysOfWeek
    if (!days || days.length === 0) {
      return addWeeks(base, 1)
    }
    // Find the next matching day of week after today
    const today = parseISO(base)
    const todayDow = today.getDay()
    const sortedDays = [...days].sort((a, b) => a - b)
    // Find next day in current week after today
    const nextDay = sortedDays.find(d => d > todayDow)
    if (nextDay !== undefined) {
      const diff = nextDay - todayDow
      const next = new Date(today)
      next.setDate(today.getDate() + diff)
      return format(next, 'yyyy-MM-dd')
    }
    // Wrap to next week
    const firstDay = sortedDays[0]
    const diff = 7 - todayDow + firstDay
    const next = new Date(today)
    next.setDate(today.getDate() + diff)
    return format(next, 'yyyy-MM-dd')
  }

  return base
}
