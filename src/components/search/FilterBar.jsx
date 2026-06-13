import { Filter } from 'lucide-react'

const filterLabels = [
  { key: 'district', label: '区域' },
  { key: 'price', label: '价格' },
  { key: 'rooms', label: '户型' },
  { key: 'area', label: '面积' },
  { key: 'more', label: '更多' },
]

export default function FilterBar({ activeKey, onOpen, onClear }) {
  return (
    <div className="flex items-center px-4 py-2 gap-2 bg-white border-b border-gray-100 overflow-x-auto">
      {filterLabels.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onOpen(key)}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors
            ${activeKey === key
              ? 'bg-green-500 text-white'
              : 'bg-gray-100 text-gray-600 active:bg-gray-200'}`}
        >
          {label}
        </button>
      ))}
      <button
        onClick={onClear}
        className="shrink-0 ml-auto flex items-center gap-1 text-xs text-gray-400"
      >
        <Filter className="w-3 h-3" /> 重置
      </button>
    </div>
  )
}
