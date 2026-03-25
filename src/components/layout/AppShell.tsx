import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { BottomNav } from './BottomNav'
import { TaskFormModal } from '../task/TaskFormModal'
import type { Task } from '../../types/task'

export function AppShell() {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  const openAdd = () => {
    setEditingTask(null)
    setModalOpen(true)
  }

  const openEdit = (task: Task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingTask(null)
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1 max-w-lg mx-auto w-full pb-28">
        <Header />
        <main className="px-4 pt-2">
          <Outlet context={{ onEditTask: openEdit, onAddTask: openAdd }} />
        </main>
      </div>

      <BottomNav onAddTask={openAdd} />

      <TaskFormModal
        isOpen={modalOpen}
        editingTask={editingTask}
        onClose={closeModal}
      />
    </div>
  )
}
