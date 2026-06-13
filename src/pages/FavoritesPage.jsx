import { useNavigate } from 'react-router-dom'
import { Heart } from 'lucide-react'
import HouseCard from '@/components/house/HouseCard'
import Skeleton from '@/components/common/Skeleton'
import useFavorites from '@/hooks/useFavorites'

export default function FavoritesPage() {
  const navigate = useNavigate()
  const { houses, loading, refresh } = useFavorites()

  return (
    <div className="min-h-full pb-16 pt-4">
      <h2 className="px-4 text-lg font-semibold text-gray-900 mb-4">我的收藏</h2>

      {loading ? (
        <Skeleton type="list" count={3} />
      ) : houses.length > 0 ? (
        <div className="px-4 flex flex-col gap-3">
          {houses.map(house => (
            <HouseCard
              key={house.id}
              house={house}
              onClick={(h) => navigate(`/house/${h.id}`)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-gray-400 py-20">
          <Heart className="w-16 h-16 text-gray-200 mb-4" />
          <p className="text-sm">还没有收藏房源</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 px-5 py-2 bg-green-500 text-white text-sm rounded-full
              active:bg-green-600 transition-colors"
          >
            去首页看看
          </button>
        </div>
      )}
    </div>
  )
}
