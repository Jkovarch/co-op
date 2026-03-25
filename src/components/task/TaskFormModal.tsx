import { Modal } from '../ui/Modal'
import { TaskForm } from './TaskForm'
import { useTaskStore } from '../../store/taskStore'
import type { Task, TaskDraft } from '../../types/task'

interface TaskFormModalProps {
  isOpen: boolean
  editingTask: Task | null
  onClose: () => void
}

export function TaskFormModal({ isOpen, editingTask, onClose }: TaskFormModalProps) {
  const { addTask, updateTask } = useTaskStore()

  const handleSubmit = (draft: TaskDraft) => {
    if (editingTask) {
      updateTask(editingTask.id, draft)
    } else {
      addTask(draft)
    }
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingTask ? 'Edit task' : 'New task'}
    >
      <TaskForm
        initialTask={editingTask ?? undefined}
        onSubmit={handleSubmit}
        onCancel={onClose}
      />
    </Modal>
  )
}
