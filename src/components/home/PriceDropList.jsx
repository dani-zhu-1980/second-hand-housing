import { useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import HouseCard from '@/components/house/HouseCard'
import Skeleton from '@/components/common/Skeleton'

export default function PriceDropList({ houses, loading, loadMore, hasMore }) {
  const navigate = useNavigate()
  const sentinel = useRef(null)

  const onIntersect = useCallback((entries) => {
    if (entries[0].isIntersecting && hasMore && !loading) {
      loadMore()
    }
  }, [hasMore, loading, loadMore])

  useEffect(() => {
    const el = sentinel.current
    if (!el) return
    const io = new IntersectionObserver(onIntersect, { rootMargin: '200px' })
    io.observe(el)
    return () => io.disconnect()
  }, [onIntersect])

  return (
    <div className="mt-4">
      <h3 className="px-4 text-base font-semibold text-gray-900 mb-3">🔥 降价好房</h3>

      <div className="px-4 flex flex-col gap-3">
        {houses.map(house => (
          <HouseCard
            key={house.id}
            house={house}
            onClick={(h) => navigate(`/house/${h.id}`)}
          />
        ))}

        {loading && <Skeleton type="list" count={2} />}
      </div>

      {/* 滚动监听点 */}
      <div ref={sentinel} className="h-4" />

      {!hasMore && houses.length > 0 && (
        <p className="text-center text-gray-400 text-xs py-4">— 已加载全部房源 —</p>
      )}

      {!loading && houses.length === 0 && (
        <div className="text-center text-gray-400 py-12">
          <p className="text-4xl mb-3">🏠</p>
          <p className="text-sm">暂无房源信息</p>
        </div>
      )}
    </div>
  )
}
