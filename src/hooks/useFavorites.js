import { useState, useEffect, useCallback } from 'react'
import { fetchAPI } from '@/utils/api'
import { useAppContext } from '@/context/AppContext'

export default function useFavorites() {
  const { userId } = useAppContext()
  const [houses, setHouses] = useState([])
  const [loading, setLoading] = useState(true)

  const loadFavorites = useCallback(async () => {
    setLoading(true)
    try {
      const { data: favs } = await fetchAPI(`/favorites?userId=${userId}`)
      if (!favs.length) { setHouses([]); return }
      // 批量获取房源详情
      const ids = favs.map(f => f.houseId).join(',')
      const allRes = await Promise.all(
        favs.map(f => fetchAPI(`/houses/${f.houseId}`).then(r => r.data).catch(() => null))
      )
      setHouses(allRes.filter(Boolean))
    } catch (e) {
      setHouses([])
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => { loadFavorites() }, [loadFavorites])

  return { houses, loading, refresh: loadFavorites }
}
