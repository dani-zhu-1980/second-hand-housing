const filterConfig = {
  district: {
    title: '区域',
    options: ['全部', '天河', '越秀', '海珠', '番禺', '白云', '荔湾', '黄埔', '南沙', '增城', '花都', '从化'],
  },
  price: {
    title: '价格',
    options: ['不限', '100万以下', '100-200万', '200-300万', '300-500万', '500万以上'],
  },
  rooms: {
    title: '户型',
    options: ['不限', '一室', '二室', '三室', '四室', '五室+'],
  },
  area: {
    title: '面积',
    options: ['不限', '50㎡以下', '50-70㎡', '70-90㎡', '90-120㎡', '120㎡以上'],
  },
  more: {
    title: '更多',
    options: ['不限', '电梯', '精装修', '满五年', '近地铁', '学区房'],
  },
}

const priceMap = { '100万以下': [null, 100], '100-200万': [100, 200], '200-300万': [200, 300], '300-500万': [300, 500], '500万以上': [500, null] }
const roomsMap = { '一室': 1, '二室': 2, '三室': 3, '四室': 4, '五室+': 5 }

export function getFilterParams(filters) {
  const p = {}
  if (filters.district && filters.district !== '全部') p.district = filters.district
  if (filters.price && filters.price !== '不限') {
    const [min, max] = priceMap[filters.price] || [null, null]
    if (min !== null) p.minPrice = min
    if (max !== null) p.maxPrice = max
  }
  if (filters.rooms && filters.rooms !== '不限') p.rooms = roomsMap[filters.rooms]
  if (filters.more && filters.more !== '不限') p.q = filters.more
  return p
}

export default function FilterSheet({ open, onClose, onApply, filters }) {
  if (!open) return null

  const config = filterConfig[open]
  const selected = filters[open] || ''

  return (
    <div className="fixed inset-0 z-40" onClick={onClose}>
      <div className="absolute inset-0 bg-black/30" />
      <div
        className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-w-[480px] mx-auto
          animate-[slideUp_0.3s_ease] pb-[env(safe-area-inset-bottom)]"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-gray-100">
          <h3 className="text-base font-semibold">{config.title}</h3>
          <button onClick={onClose} className="text-gray-400 text-sm">取消</button>
        </div>
        <div className="p-5 flex flex-wrap gap-3">
          {config.options.map(opt => (
            <button
              key={opt}
              onClick={() => onApply(open, opt === '不限' && open !== 'more' ? '' : opt)}
              className={`px-4 py-2 rounded-full text-sm transition-colors
                ${selected === opt || (opt === '不限' && !selected)
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-600 active:bg-gray-200'}`}
            >
              {opt}
            </button>
          ))}
        </div>
        <div className="px-5 pb-5 pt-2">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-green-500 text-white text-sm font-medium rounded-xl
              active:bg-green-600 transition-colors"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  )
}
