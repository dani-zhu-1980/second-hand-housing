import { useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'

/**
 * 经纪人头像组件 — 加载失败时回退为首字母头像
 * @param {{ name: string, avatar: string }} props
 */
function AgentAvatar({ name, avatar }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
        <span className="text-sm font-medium text-green-600">{name?.[0]}</span>
      </div>
    )
  }
  return (
    <img
      src={avatar}
      alt={name}
      onError={() => setFailed(true)}
      className="w-10 h-10 rounded-full object-cover shrink-0"
    />
  )
}

export default function AgentBar({ agent, onChat }) {
  if (!agent) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100
      pb-[env(safe-area-inset-bottom)] max-w-[480px] mx-auto">
      <div className="flex items-center px-4 py-2.5 gap-3">
        {/* 经纪人信息 */}
        <button onClick={onChat} className="flex items-center gap-2.5 flex-1 min-w-0">
          <AgentAvatar name={agent.name} avatar={agent.avatar} />
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{agent.name}</p>
            <p className="text-xs text-gray-400">{agent.title} · {agent.rating}⭐</p>
          </div>
        </button>

        {/* 操作按钮 */}
        <button
          onClick={() => alert('聊天功能开发中')}
          className="flex items-center gap-1 px-4 py-2 bg-green-500 text-white text-sm font-medium
            rounded-full active:bg-green-600 transition-colors shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          在线聊
        </button>
        <button
          onClick={() => alert(`${agent.name}\n${agent.phone}\n\n电话咨询功能开发中`)}
          className="flex items-center gap-1 px-4 py-2 bg-green-50 text-green-600 text-sm font-medium
            rounded-full active:bg-green-100 transition-colors shrink-0"
        >
          <Phone className="w-4 h-4" />
          电话咨询
        </button>
      </div>
    </div>
  )
}
