import { Heart } from 'lucide-react'
import { useAppContext } from '@/context/AppContext'

export default function HouseCard({ house, onClick }) {
  const { isFavorited, toggleFavorite } = useAppContext()
  const favorited = isFavorited(house.id)

  const handleFavorite = (e) => {
    e.stopPropagation()
    toggleFavorite(house.id)
  }

  return (
    <div
      className="bg-white rounded-xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
      onClick={() => onClick?.(house)}
    >
      {/* 封面图 */}
      <div className="relative aspect-[4/3] bg-gray-100">
        <img
          src={house.images[0]}
          alt={house.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* 标签 */}
        {house.tags?.[0] && (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-[10px] px-1.5 py-0.5 rounded">
            {house.tags[0]}
          </span>
        )}
        {/* VR 标签 */}
        {house.vrUrl && (
          <span className="absolute bottom-2 right-2 bg-blue-500/90 text-white text-[10px] px-1.5 py-0.5 rounded-full">
            VR
          </span>
        )}
      </div>

      {/* 信息区 */}
      <div className="p-3">
        <div className="flex items-start justify-between">
          <h3 className="text-sm font-medium text-gray-900 line-clamp-1 flex-1 mr-2">
            {house.title}
          </h3>
          <button onClick={handleFavorite} className="shrink-0 mt-0.5">
            <Heart
              className={`w-4 h-4 ${favorited ? 'fill-red-500 text-red-500' : 'text-gray-300'}`}
            />
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-1">
          {house.rooms}室{house.halls}厅 · {house.area}㎡ · {house.orientation} · {house.floor} · {house.decoration}
        </p>

        <div className="flex items-baseline mt-2 gap-1">
          <span className="text-lg font-bold text-red-500">{house.price}万</span>
          <span className="text-xs text-gray-400">{house.unitPrice}元/㎡</span>
        </div>
      </div>
    </div>
  )
}
