import { useState, useEffect, useCallback, useRef } from 'react'
import { fetchAPI } from '@/utils/api'

export default function useHouses(params = {}) {
  const [houses, setHouses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const limit = 10
  const paramsRef = useRef(params)
  paramsRef.current = params

  const fetchHouses = useCallback(async (pageNum, reset = false) => {
    setLoading(true)
    setError(null)
    try {
      const p = paramsRef.current
      const query = [`_page=${pageNum}`, `_limit=${limit}`]
      if (p.district) query.push(`district=${p.district}`)
      if (p.minPrice) query.push(`price_gte=${p.minPrice}`)
      if (p.maxPrice) query.push(`price_lte=${p.maxPrice}`)
      if (p.rooms) query.push(`rooms=${p.rooms}`)
      if (p.sort) query.push(`_sort=${p.sort}`, `_order=${p.order || 'asc'}`)
      if (p.q) query.push(`q=${encodeURIComponent(p.q)}`)

      const { data } = await fetchAPI(`/houses?${query.join('&')}`)
      setHouses(prev => reset ? data : [...prev, ...data])
      setHasMore(data.length === limit)
      setPage(pageNum)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  // 参数变化时重新获取
  const paramsKey = JSON.stringify(params)
  useEffect(() => {
    fetchHouses(1, true)
  }, [paramsKey]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadMore = useCallback(() => {
    if (!loading && hasMore) fetchHouses(page + 1)
  }, [loading, hasMore, page, fetchHouses])

  const refresh = useCallback(() => fetchHouses(1, true), [fetchHouses])

  return { houses, loading, error, loadMore, hasMore, refresh }
}
