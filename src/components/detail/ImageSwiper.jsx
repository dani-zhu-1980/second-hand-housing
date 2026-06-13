import { useState, useRef, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function ImageSwiper({ images, vrUrl }) {
  const [index, setIndex] = useState(0)
  const touchStart = useRef(0)
  const touchDelta = useRef(0)

  const go = useCallback((dir) => {
    setIndex(prev => Math.max(0, Math.min(prev + dir, images.length - 1)))
  }, [images.length])

  const handleTouchStart = (e) => { touchStart.current = e.touches[0].clientX }
  const handleTouchMove = (e) => { touchDelta.current = e.touches[0].clientX - touchStart.current }
  const handleTouchEnd = () => {
    if (touchDelta.current > 50) go(-1)
    else if (touchDelta.current < -50) go(1)
    touchDelta.current = 0
  }

  return (
    <div
      className="relative aspect-[4/3] bg-gray-200 overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <img
        src={images[index]}
        alt={`${index + 1}/${images.length}`}
        className="w-full h-full object-cover transition-opacity duration-300"
      />

      {/* 左右箭头 */}
      {index > 0 && (
        <button
          onClick={() => go(-1)}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/30 rounded-full
            flex items-center justify-center text-white"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}
      {index < images.length - 1 && (
        <button
          onClick={() => go(1)}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/30 rounded-full
            flex items-center justify-center text-white"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}

      {/* VR 标签 */}
      {vrUrl && (
        <div className="absolute bottom-3 right-3 bg-blue-500 text-white text-xs font-medium
          px-3 py-1.5 rounded-full cursor-pointer active:bg-blue-600 transition-colors">
          VR 看房
        </div>
      )}

      {/* 图片索引 */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs
        px-2.5 py-1 rounded-full">
        {index + 1}/{images.length}
      </div>

      {/* 圆点指示器 */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-colors ${i === index ? 'bg-white' : 'bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  )
}
