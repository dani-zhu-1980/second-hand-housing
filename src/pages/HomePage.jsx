import { useNavigate } from 'react-router-dom'
import { Bell, Search } from 'lucide-react'
import CitySelector from '@/components/home/CitySelector'
import IconGrid from '@/components/home/IconGrid'
import RecommendTabs from '@/components/home/RecommendTabs'
import PriceDropList from '@/components/home/PriceDropList'
import useHouses from '@/hooks/useHouses'

export default function HomePage() {
  const navigate = useNavigate()
  const { houses, loading, loadMore, hasMore } = useHouses()

  return (
    <div className="min-h-full pb-16">
      {/* 顶部绿色区域 */}
      <div className="bg-green-500 pt-[env(safe-area-inset-top)] pb-8 px-4">
        <div className="flex items-center justify-between pt-3">
          <CitySelector />
          <Bell className="w-5 h-5 text-white" />
        </div>

        {/* 搜索入口 */}
        <div
          className="mt-4 bg-white/20 rounded-xl px-4 py-2.5 flex items-center gap-2
            cursor-pointer active:scale-[0.98] transition-transform"
          onClick={() => navigate('/search')}
        >
          <Search className="w-4 h-4 text-white/70" />
          <span className="text-sm text-white/70">搜小区 / 商圈 / 地铁站</span>
        </div>
      </div>

      {/* 金刚区 */}
      <IconGrid />

      {/* 为你推荐 */}
      <RecommendTabs houses={houses} loading={loading} />

      {/* 降价好房 */}
      <PriceDropList
        houses={houses}
        loading={loading}
        loadMore={loadMore}
        hasMore={hasMore}
      />
    </div>
  )
}
