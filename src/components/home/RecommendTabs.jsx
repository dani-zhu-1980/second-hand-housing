import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import HouseCard from '@/components/house/HouseCard'
import Skeleton from '@/components/common/Skeleton'

const tabs = ['为你推荐', '二手房', '新房', '租房', '装修']

export default function RecommendTabs({ houses, loading }) {
  const [active, setActive] = useState(0)
  const navigate = useNavigate()

  return (
    <div className="mt-4">
      <div className="flex items-center gap-0 px-4">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActive(i)}
            className={`text-sm whitespace-nowrap px-3 py-2 rounded-full transition-colors
              ${i === active ? 'bg-gray-900 text-white font-medium' : 'text-gray-500'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-3 px-4">
        {loading ? (
          <Skeleton type="card" count={4} />
        ) : (
          <div className="flex gap-3 overflow-x-auto -mr-4 pr-4 snap-x snap-mandatory">
            {houses.slice(0, 8).map(house => (
              <div key={house.id} className="w-[220px] shrink-0 snap-start">
                <HouseCard
                  house={house}
                  onClick={(h) => navigate(`/house/${h.id}`)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
