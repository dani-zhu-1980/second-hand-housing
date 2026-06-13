import { NavLink, useLocation } from 'react-router-dom'
import { Home, Heart, MessageCircle, Building2, User } from 'lucide-react'

const tabs = [
  { path: '/', label: '首页', Icon: Home },
  { path: '/favorites', label: '收藏', Icon: Heart },
  { path: '/messages', label: '消息', Icon: MessageCircle },
  { path: '/my-home', label: '我家', Icon: Building2 },
  { path: '/profile', label: '我的', Icon: User },
]

export default function TabBar() {
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100
      pb-[env(safe-area-inset-bottom)] max-w-[480px] mx-auto">
      <div className="flex justify-around items-center h-14">
        {tabs.map(({ path, label, Icon }) => {
          const active = location.pathname === path
          return (
            <NavLink
              key={path}
              to={path}
              className={`flex flex-col items-center justify-center flex-1 h-full
                ${active ? 'text-green-500' : 'text-gray-400'}`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">{label}</span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
