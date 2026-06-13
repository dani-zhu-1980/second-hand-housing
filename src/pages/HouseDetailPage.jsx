import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Heart, Share2, MapPin } from 'lucide-react'
import { fetchAPI } from '@/utils/api'
import { useAppContext } from '@/context/AppContext'
import useScrollTop from '@/hooks/useScrollTop'
import ImageSwiper from '@/components/detail/ImageSwiper'
import Highlights from '@/components/detail/Highlights'
import CommunityInfo from '@/components/detail/CommunityInfo'
import PriceAnalysis from '@/components/detail/PriceAnalysis'
import NearbyComp from '@/components/detail/Nearby'
import AgentBar from '@/components/detail/AgentBar'
import Skeleton from '@/components/common/Skeleton'

export default function HouseDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const scrolled = useScrollTop(250)
  const { isFavorited, toggleFavorite } = useAppContext()

  const [house, setHouse] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetchAPI(`/houses/${id}`)
      .then(({ data }) => setHouse(data))
      .catch(() => setHouse(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="min-h-full bg-gray-50">
        <div className="animate-pulse">
          <div className="aspect-[4/3] bg-gray-200" />
          <div className="p-4 space-y-3">
            <div className="h-6 bg-gray-200 rounded w-1/3" />
            <div className="h-4 bg-gray-100 rounded w-2/3" />
            <div className="h-4 bg-gray-100 rounded w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!house) {
    return (
      <div className="min-h-full flex flex-col items-center justify-center text-gray-400">
        <p className="text-5xl mb-4">🏚️</p>
        <p className="text-sm">房源不存在或已下架</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-green-500 text-sm">返回</button>
      </div>
    )
  }

  const favorited = isFavorited(house.id)

  return (
    <div className="min-h-full bg-gray-50 pb-20">
      {/* 顶部导航 — 透明→白色渐变 */}
      <div
        className={`fixed top-0 left-0 right-0 z-30 max-w-[480px] mx-auto pt-[env(safe-area-inset-top)]
          transition-colors duration-300 ${scrolled ? 'bg-white shadow-sm' : 'bg-transparent'}`}
      >
        <div className="flex items-center justify-between px-4 py-2">
          <button
            onClick={() => navigate(-1)}
            className={`w-8 h-8 rounded-full flex items-center justify-center
              ${scrolled ? 'bg-gray-100' : 'bg-black/30'}`}
          >
            <ArrowLeft className={`w-4 h-4 ${scrolled ? 'text-gray-700' : 'text-white'}`} />
          </button>
          {scrolled && (
            <span className="text-sm font-medium text-gray-900 truncate max-w-[60%]">{house.title}</span>
          )}
          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleFavorite(house.id)}
              className={`w-8 h-8 rounded-full flex items-center justify-center
                ${scrolled ? 'bg-gray-100' : 'bg-black/30'}`}
            >
              <Heart
                className={`w-4 h-4 ${favorited ? 'fill-red-500 text-red-500' : 'text-white'}`}
              />
            </button>
            <button className={`w-8 h-8 rounded-full flex items-center justify-center ${scrolled ? 'bg-gray-100' : 'bg-black/30'}`}>
              <Share2 className={`w-4 h-4 ${scrolled ? 'text-gray-700' : 'text-white'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* 图片轮播 */}
      <ImageSwiper images={house.images} vrUrl={house.vrUrl} />

      {/* 价格信息区 */}
      <div className="bg-white px-4 py-4">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-red-500">{house.price}万</span>
          <span className="text-sm text-gray-400">{house.unitPrice.toLocaleString()}元/㎡</span>
        </div>
        <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
          <MapPin className="w-3.5 h-3.5 text-gray-400" />
          <span>{house.district} · {house.bizCircle} · {house.community}</span>
        </div>
        <div className="flex flex-wrap gap-3 mt-3 text-sm text-gray-500">
          <span>{house.rooms}室{house.halls}厅</span>
          <span className="text-gray-200">|</span>
          <span>{house.area}㎡</span>
          <span className="text-gray-200">|</span>
          <span>{house.orientation}</span>
          <span className="text-gray-200">|</span>
          <span>{house.floor}/{house.totalFloor}层</span>
          <span className="text-gray-200">|</span>
          <span>{house.year}年建成</span>
          <span className="text-gray-200">|</span>
          <span>{house.decoration}</span>
          {house.elevator && <><span className="text-gray-200">|</span><span>有电梯</span></>}
        </div>
      </div>

      {/* 房源亮点 */}
      <Highlights items={house.highlights} />

      {/* 小区信息 */}
      <CommunityInfo info={house.communityInfo} />

      {/* 房价分析 */}
      <PriceAnalysis unitPrice={house.unitPrice} />

      {/* 周边配套 */}
      <NearbyComp items={house.nearby} />

      {/* 底部间距 */}
      <div className="h-4" />

      {/* 经纪人操作栏 */}
      <AgentBar agent={house.agent} onChat={() => alert('聊天窗口开发中')} />
    </div>
  )
}
