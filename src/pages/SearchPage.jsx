import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Search, X } from 'lucide-react'
import SearchHistory, { addHistory, getHistory } from '@/components/search/SearchHistory'
import FilterBar from '@/components/search/FilterBar'
import FilterSheet, { getFilterParams } from '@/components/search/FilterSheet'
import SortBar from '@/components/search/SortBar'
import HouseCard from '@/components/house/HouseCard'
import Skeleton from '@/components/common/Skeleton'
import useHouses from '@/hooks/useHouses'

export default function SearchPage() {
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [keyword, setKeyword] = useState('')
  const [showHistory, setShowHistory] = useState(true)
  const [suggestions, setSuggestions] = useState([])
  const [filterOpen, setFilterOpen] = useState(null)
  const [filters, setFilters] = useState({})
  const [sort, setSort] = useState({ sort: '', order: '' })
  const debounceRef = useRef(null)

  // 构建 API 参数
  const apiParams = useMemo(() => {
    const p = { ...getFilterParams(filters) }
    if (keyword) p.q = keyword
    if (sort.sort) { p.sort = sort.sort; p.order = sort.order }
    return p
  }, [filters, keyword, sort])

  const { houses, loading, loadMore, hasMore } = useHouses(apiParams)

  // 自动聚焦
  useEffect(() => { inputRef.current?.focus() }, [])

  // 300ms 防抖联想
  const handleInput = useCallback((val) => {
    setQuery(val)
    setShowHistory(true)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (!val.trim()) {
      setSuggestions([])
      return
    }
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/houses?q=${encodeURIComponent(val)}&_limit=5`)
        const data = await res.json()
        setSuggestions(data.map(h => h.title))
      } catch { setSuggestions([]) }
    }, 300)
  }, [])

  // 执行搜索
  const doSearch = useCallback((kw) => {
    const k = kw.trim()
    if (!k) return
    setKeyword(k)
    setShowHistory(false)
    addHistory(k)
    setSuggestions([])
  }, [])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') doSearch(query)
  }, [query, doSearch])

  const handleClear = () => {
    setQuery('')
    setKeyword('')
    setShowHistory(true)
    setSuggestions([])
    setFilters({})
    setSort({ sort: '', order: '' })
    inputRef.current?.focus()
  }

  const handleFilterApply = (key, val) => {
    setFilters(prev => ({ ...prev, [key]: val }))
    setShowHistory(false)
  }

  const handleFilterClear = () => {
    setFilters({})
    setFilterOpen(null)
    setShowHistory(false)
  }

  const historyList = getHistory()

  return (
    <div className="flex flex-col h-full bg-white">
      {/* 搜索头部 */}
      <div className="flex items-center gap-3 px-4 pt-[env(safe-area-inset-top)] pb-2">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <div className="flex-1 flex items-center bg-gray-100 rounded-xl px-3 py-2">
          <Search className="w-4 h-4 text-gray-400 shrink-0" />
          <input
            ref={inputRef}
            className="flex-1 ml-2 bg-transparent text-sm outline-none placeholder-gray-400"
            placeholder="搜小区 / 商圈 / 地铁站"
            value={query}
            onChange={e => handleInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          {query && (
            <button onClick={handleClear}>
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>
        <button
          onClick={() => doSearch(query)}
          className="text-sm text-green-500 font-medium shrink-0"
        >
          搜索
        </button>
      </div>

      {/* 输入态：历史 + 联想 */}
      {showHistory && !keyword && (
        <>
          <SearchHistory
            onSelect={(kw) => { setQuery(kw); doSearch(kw) }}
            onClear={() => localStorage.removeItem('search_history')}
          />
          {suggestions.length > 0 && (
            <div className="px-4 mt-4">
              <p className="text-xs text-gray-400 mb-2">搜索建议</p>
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => { setQuery(s); doSearch(s) }}
                  className="block w-full text-left py-2.5 text-sm text-gray-700 border-b border-gray-50
                    active:bg-gray-50 px-2 -mx-2 rounded"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {/* 结果态 */}
      {!showHistory && (
        <>
          <FilterBar
            activeKey={filterOpen}
            onOpen={setFilterOpen}
            onClear={handleFilterClear}
          />
          <SortBar active={sort} onChange={setSort} />

          <div className="flex-1 overflow-y-auto">
            <div className="px-4 pt-3 flex flex-col gap-3 pb-4">
              {!loading && (
                <p className="text-xs text-gray-400">
                  找到 {houses.length} 套房源
                </p>
              )}

              {houses.map(house => (
                <HouseCard
                  key={house.id}
                  house={house}
                  onClick={(h) => navigate(`/house/${h.id}`)}
                />
              ))}

              {loading && <Skeleton type="list" count={3} />}

              {houses.length > 0 && hasMore && (
                <button
                  onClick={loadMore}
                  disabled={loading}
                  className="text-sm text-green-500 py-3 active:text-green-600"
                >
                  {loading ? '加载中...' : '加载更多'}
                </button>
              )}

              {!loading && houses.length === 0 && (
                <div className="text-center text-gray-400 py-16">
                  <p className="text-5xl mb-4">🔍</p>
                  <p className="text-sm">未找到相关房源</p>
                  <p className="text-xs mt-1">试试其他关键词或筛选条件</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* 筛选面板 */}
      <FilterSheet
        open={filterOpen}
        onClose={() => setFilterOpen(null)}
        onApply={handleFilterApply}
        filters={filters}
      />
    </div>
  )
}
