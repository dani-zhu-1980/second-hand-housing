export default function CommunityInfo({ info }) {
  if (!info) return null

  return (
    <div className="bg-white mx-4 mt-3 rounded-xl p-4">
      <h3 className="text-base font-semibold text-gray-900 mb-3">🏠 小区信息</h3>
      <div className="grid grid-cols-2 gap-y-3 gap-x-4">
        <InfoItem label="容积率" value={info.plotRatio} />
        <InfoItem label="绿化率" value={info.greenRate} />
        <InfoItem label="物业费" value={info.propertyFee} />
        <InfoItem label="楼栋数" value={`${info.buildingCount}栋`} />
        <InfoItem label="总户数" value={`${info.totalHouses}户`} />
      </div>
    </div>
  )
}

function InfoItem({ label, value }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-400">{label}</span>
      <span className="text-sm text-gray-800">{value}</span>
    </div>
  )
}
