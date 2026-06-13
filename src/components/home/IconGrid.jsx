import { Home, Building, Key, Paintbrush, Calculator, Star, Banknote } from 'lucide-react'

const icons = [
  { label: '买二手房', Icon: Home, color: 'text-blue-500', bg: 'bg-blue-50' },
  { label: '新房', Icon: Building, color: 'text-green-500', bg: 'bg-green-50' },
  { label: '租房', Icon: Key, color: 'text-orange-500', bg: 'bg-orange-50' },
  { label: '装修', Icon: Paintbrush, color: 'text-purple-500', bg: 'bg-purple-50' },
  { label: '房贷计算', Icon: Calculator, color: 'text-cyan-500', bg: 'bg-cyan-50' },
  { label: '必看好房', Icon: Star, color: 'text-red-500', bg: 'bg-red-50' },
  { label: '卖房', Icon: Banknote, color: 'text-amber-500', bg: 'bg-amber-50' },
]

export default function IconGrid() {
  return (
    <div className="bg-white mx-4 mt-[-20px] rounded-2xl shadow-sm relative z-10 px-4 py-5">
      <div className="grid grid-cols-4 gap-y-4">
        {icons.slice(0, 4).map(({ label, Icon, color, bg }) => (
          <div key={label} className="flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform">
            <div className={`w-11 h-11 rounded-2xl ${bg} flex items-center justify-center`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <span className="text-[11px] text-gray-600">{label}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-y-4 mt-3">
        {icons.slice(4).map(({ label, Icon, color, bg }) => (
          <div key={label} className="flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform">
            <div className={`w-11 h-11 rounded-2xl ${bg} flex items-center justify-center`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <span className="text-[11px] text-gray-600">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
