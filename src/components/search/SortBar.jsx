import { ArrowUpDown, ArrowUp, ArrowDown, Clock } from 'lucide-react'

const sorts = [
  { key: '', label: '默认', Icon: ArrowUpDown },
  { key: 'price', order: 'asc', label: '价格↑', Icon: ArrowUp },
  { key: 'price', order: 'desc', label: '价格↓', Icon: ArrowDown },
  { key: 'area', order: 'asc', label: '面积↑', Icon: ArrowUp },
  { key: 'area', order: 'desc', label: '面积↓', Icon: ArrowDown },
  { key: 'createdAt', order: 'desc', label: '最新', Icon: Clock },
]

export default function SortBar({ active, onChange }) {
  const activeIdx = sorts.findIndex(s => s.key === active.sort && s.order === active.order)
  const current = activeIdx >= 0 ? activeIdx : 0

  return (
    <div className="flex items-center gap-0 px-4 py-2 bg-white border-b border-gray-50 overflow-x-auto">
      {sorts.map((s, i) => {
        const isActive = i === current
        return (
          <button
            key={s.label}
            onClick={() => onChange({ sort: s.key, order: s.order })}
            className={`shrink-0 flex items-center gap-1 px-3 py-1.5 text-xs rounded-full transition-colors
              ${isActive ? 'bg-green-50 text-green-600 font-medium' : 'text-gray-500 active:bg-gray-50'}`}
          >
            {s.label}
            {isActive && <s.Icon className="w-3 h-3" />}
          </button>
        )
      })}
    </div>
  )
}
