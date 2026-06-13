export default function Highlights({ items }) {
  if (!items?.length) return null

  return (
    <div className="bg-white mx-4 mt-3 rounded-xl p-4">
      <h3 className="text-base font-semibold text-gray-900 mb-3">✨ 房源亮点</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((h, i) => (
          <span
            key={i}
            className="px-4 py-2 bg-green-50 text-green-700 text-sm font-medium rounded-lg"
          >
            {h}
          </span>
        ))}
      </div>
    </div>
  )
}
