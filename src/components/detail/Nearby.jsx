export default function Nearby({ items }) {
  if (!items?.length) return null

  return (
    <div className="bg-white mx-4 mt-3 rounded-xl p-4">
      <h3 className="text-base font-semibold text-gray-900 mb-3">📍 周边配套</h3>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="text-lg">{item.icon}</span>
            <div className="flex-1">
              <span className="text-sm text-gray-800">{item.name}</span>
            </div>
            <span className="text-xs text-gray-400">{item.distance}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
