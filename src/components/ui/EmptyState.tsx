interface EmptyStateProps {
  icon?: string
  title: string
  message: string
  action?: { label: string; onClick: () => void }
}

export function EmptyState({ icon = '✨', title, message, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-lg font-bold text-slate-700 mb-2">{title}</h3>
      <p className="text-sm text-slate-400 max-w-xs leading-relaxed">{message}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-5 px-5 py-2.5 bg-brand-primary text-white rounded-xl text-sm font-medium hover:bg-violet-600 transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
