import { MessageCircle } from 'lucide-react'

export default function MessagesPage() {
  return (
    <div className="min-h-full flex flex-col items-center justify-center text-gray-400 pb-16">
      <MessageCircle className="w-16 h-16 text-gray-200 mb-4" />
      <p className="text-sm">暂无消息</p>
      <p className="text-xs mt-1">经纪人消息将会显示在这里</p>
    </div>
  )
}
