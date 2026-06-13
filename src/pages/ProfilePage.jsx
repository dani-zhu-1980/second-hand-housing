import { User } from 'lucide-react'

export default function ProfilePage() {
  return (
    <div className="min-h-full flex flex-col items-center justify-center text-gray-400 pb-16">
      <User className="w-16 h-16 text-gray-200 mb-4" />
      <p className="text-sm">个人中心</p>
      <p className="text-xs mt-1">登录后可查看个人信息</p>
    </div>
  )
}
