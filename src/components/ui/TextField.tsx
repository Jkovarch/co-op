import { type InputHTMLAttributes } from 'react'

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  error?: string
}

export function TextField({ label, hint, error, className = '', ...props }: TextFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <input
        className={`w-full px-3 py-2.5 rounded-xl border text-slate-800 placeholder-slate-400 text-sm transition-colors
          ${error ? 'border-red-400 focus:ring-red-300' : 'border-slate-200 focus:border-brand-primary focus:ring-brand-primary/20'}
          focus:outline-none focus:ring-2 bg-white ${className}`}
        {...props}
      />
      {hint && !error && <p className="text-xs text-slate-400">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  hint?: string
}

export function TextArea({ label, hint, className = '', ...props }: TextAreaProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <textarea
        rows={3}
        className={`w-full px-3 py-2.5 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 text-sm
          focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary bg-white resize-none transition-colors ${className}`}
        {...props}
      />
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
    </div>
  )
}
