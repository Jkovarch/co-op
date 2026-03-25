import type { Task } from '../types/task'
import { Priority, Category } from '../types/task'
import { isOverdue, isDueToday } from './dateUtils'

const PRIORITY_ORDER: Record<Priority, number> = {
  [Priority.High]: 0,
  [Priority.Medium]: 1,
  [Priority.Low]: 2,
}

export function sortTasksByPriority(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    // Overdue first
    const aOver = isOverdue(a) ? 0 : 1
    const bOver = isOverdue(b) ? 0 : 1
    if (aOver !== bOver) return aOver - bOver
    // Then by priority
    const pDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
    if (pDiff !== 0) return pDiff
    // Then by due date
    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate)
    if (a.dueDate) return -1
    if (b.dueDate) return 1
    return a.createdAt.localeCompare(b.createdAt)
  })
}

export function getOverdueTasks(tasks: Task[]): Task[] {
  return tasks.filter(t => !t.isComplete && isOverdue(t))
}

export function getTodayTasks(tasks: Task[]): Task[] {
  return tasks.filter(t => !t.isComplete && isDueToday(t))
}

export function getUpcomingTasks(tasks: Task[]): Task[] {
  return tasks.filter(t => {
    if (t.isComplete) return false
    if (!t.dueDate) return false
    return !isDueToday(t) && !isOverdue(t)
  })
}

export function getUnscheduledTasks(tasks: Task[]): Task[] {
  return tasks.filter(t => !t.isComplete && !t.dueDate)
}

export function getCompletedTasks(tasks: Task[]): Task[] {
  return tasks.filter(t => t.isComplete)
}

export function getTasksByCategory(tasks: Task[], category: Category): Task[] {
  return tasks.filter(t => t.category === category)
}
