export default function PriceAnalysis({ unitPrice }) {
  // 模拟对比数据
  const communityAvg = Math.round(unitPrice * (0.85 + Math.random() * 0.15))
  const bizAvg = Math.round(unitPrice * (0.8 + Math.random() * 0.2))
  const maxPrice = Math.max(unitPrice, communityAvg, bizAvg)

  return (
    <div className="bg-white mx-4 mt-3 rounded-xl p-4">
      <h3 className="text-base font-semibold text-gray-900 mb-4">💰 房价分析</h3>
      <div className="space-y-4">
        <Bar label="本房源" value={unitPrice} max={maxPrice} color="bg-green-500" />
        <Bar label="同小区均价" value={communityAvg} max={maxPrice} color="bg-gray-300" />
        <Bar label="同商圈均价" value={bizAvg} max={maxPrice} color="bg-gray-200" />
      </div>
    </div>
  )
}

function Bar({ label, value, max, color }) {
  const pct = max > 0 ? (value / max) * 100 : 0
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-gray-500 w-20 shrink-0">{label}</span>
      <div className="flex-1 h-5 bg-gray-100 rounded-full overflow-hidden relative">
        <div
          className={`h-full ${color} rounded-full transition-all duration-700`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs font-medium text-gray-700 w-16 text-right">
        {value.toLocaleString()}元/㎡
      </span>
    </div>
  )
}
