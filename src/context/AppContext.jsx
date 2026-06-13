import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { fetchAPI } from '@/utils/api'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [favorites, setFavorites] = useState([])
  const [userId] = useState(() => {
    const stored = localStorage.getItem('userId')
    if (stored) return stored
    const id = 'user_' + Date.now()
    localStorage.setItem('userId', id)
    return id
  })

  // 加载收藏列表
  useEffect(() => {
    fetchAPI(`/favorites?userId=${userId}`)
      .then(({ data }) => setFavorites(data))
      .catch(() => {})
  }, [userId])

  const toggleFavorite = useCallback(async (houseId) => {
    const exist = favorites.find(f => f.houseId === houseId)
    if (exist) {
      await fetchAPI(`/favorites/${exist.id}`, { method: 'DELETE' })
      setFavorites(prev => prev.filter(f => f.id !== exist.id))
    } else {
      const res = await fetch(`/api/favorites`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, houseId })
      })
      const data = await res.json()
      setFavorites(prev => [...prev, data])
    }
  }, [favorites, userId])

  const isFavorited = useCallback((houseId) => {
    return favorites.some(f => f.houseId === houseId)
  }, [favorites])

  return (
    <AppContext.Provider value={{ favorites, userId, toggleFavorite, isFavorited }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppContext must be used within AppProvider')
  return ctx
}
