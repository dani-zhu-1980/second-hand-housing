import { Building2 } from 'lucide-react'

export default function MyHomePage() {
  return (
    <div className="min-h-full flex flex-col items-center justify-center text-gray-400 pb-16">
      <Building2 className="w-16 h-16 text-gray-200 mb-4" />
      <p className="text-sm">我的房源管理</p>
      <p className="text-xs mt-1">发布或管理您的房源信息</p>
    </div>
  )
}
