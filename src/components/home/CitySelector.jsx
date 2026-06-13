import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function CitySelector() {
  const [show, setShow] = useState(false)

  return (
    <>
      <button
        onClick={() => setShow(true)}
        className="flex items-center gap-1 px-1"
      >
        <span className="text-white font-medium">广州</span>
        <ChevronDown className="w-4 h-4 text-white/80" />
      </button>

      {show && (
        <div className="fixed inset-0 z-50" onClick={() => setShow(false)}>
          <div className="absolute inset-0 bg-black/30" />
          <div
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-w-[480px] mx-auto
              animate-[slideUp_0.3s_ease] pb-[env(safe-area-inset-bottom)]"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-gray-100">
              <h3 className="text-base font-semibold">选择城市</h3>
              <button onClick={() => setShow(false)} className="text-gray-400 text-sm">取消</button>
            </div>
            <div className="px-5 py-4">
              <div className="bg-green-50 text-green-600 text-sm font-medium px-4 py-3 rounded-lg">
                🏙️ 广州 — 当前城市
              </div>
              <p className="text-gray-400 text-xs text-center mt-4">更多城市即将上线</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
