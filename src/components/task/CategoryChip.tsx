import { Category, CATEGORY_META } from '../../types/task'

interface CategoryChipProps {
  category: Category
  size?: 'sm' | 'md'
}

export function CategoryChip({ category, size = 'sm' }: CategoryChipProps) {
  const meta = CATEGORY_META[category]
  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${meta.bg} ${meta.color}
      ${size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'}`}>
      <span>{meta.emoji}</span>
      {meta.label}
    </span>
  )
}
