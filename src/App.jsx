import { Routes, Route, Outlet } from 'react-router-dom'
import TabBar from '@/components/layout/TabBar'
import HomePage from '@/pages/HomePage'
import SearchPage from '@/pages/SearchPage'
import HouseDetailPage from '@/pages/HouseDetailPage'
import FavoritesPage from '@/pages/FavoritesPage'
import MessagesPage from '@/pages/MessagesPage'
import MyHomePage from '@/pages/MyHomePage'
import ProfilePage from '@/pages/ProfilePage'

function TabBarLayout() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto">
        <Outlet />
      </div>
      <TabBar />
    </div>
  )
}

export default function App() {
  return (
    <div className="max-w-[480px] mx-auto h-full bg-gray-50 relative">
      <Routes>
        <Route element={<TabBarLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/my-home" element={<MyHomePage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
        {/* 搜索页和详情页无 TabBar */}
        <Route path="/search" element={<SearchPage />} />
        <Route path="/house/:id" element={<HouseDetailPage />} />
      </Routes>
    </div>
  )
}
