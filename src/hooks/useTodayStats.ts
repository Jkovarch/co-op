import { useTaskStore } from '../store/taskStore'
import { getTodayTasks, getOverdueTasks, getCompletedTasks } from '../utils/taskUtils'
import { isDueToday } from '../utils/dateUtils'

export function useTodayStats() {
  const tasks = useTaskStore(s => s.tasks)
  const streak = useTaskStore(s => s.streak)

  const todayTasks = getTodayTasks(tasks)
  const overdueTasks = getOverdueTasks(tasks)
  const completedToday = getCompletedTasks(tasks).filter(t =>
    t.completedAt && isDueToday({ ...t, isComplete: false })
  ).length

  const totalDueToday = todayTasks.length + overdueTasks.length
  const allDoneToday = totalDueToday > 0 && todayTasks.length === 0 && overdueTasks.length === 0

  return {
    dueToday: todayTasks.length,
    overdueCount: overdueTasks.length,
    completedToday,
    totalDueToday,
    allDoneToday,
    streak,
  }
}
