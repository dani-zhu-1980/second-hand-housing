import { X, Clock } from 'lucide-react'
import { useState, useEffect } from 'react'

const HISTORY_KEY = 'search_history'

export function getHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]') }
  catch { return [] }
}

export function addHistory(keyword) {
  const h = getHistory().filter(k => k !== keyword)
  h.unshift(keyword)
  localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, 10)))
}

export default function SearchHistory({ onSelect, onClear }) {
  const [history, setHistory] = useState([])

  const refresh = () => setHistory(getHistory())

  useEffect(() => { refresh() }, [])

  if (!history.length) return null

  return (
    <div className="px-4 mt-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">搜索历史</span>
        <button
          onClick={() => { onClear?.(); refresh() }}
          className="text-xs text-gray-400 flex items-center gap-0.5"
        >
          <X className="w-3 h-3" /> 清空
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {history.map((kw, i) => (
          <button
            key={kw + i}
            onClick={() => { onSelect?.(kw); addHistory(kw); refresh() }}
            className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full text-xs text-gray-600
              active:bg-gray-200 transition-colors"
          >
            <Clock className="w-3 h-3 text-gray-400" />
            {kw}
          </button>
        ))}
      </div>
    </div>
  )
}
