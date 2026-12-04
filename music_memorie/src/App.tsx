import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/Auth'
import { PlayerProvider } from './context/Player'
import Layout from './components/Layout'
import AuthPage from './pages/Auth'
import Home from './pages/Home'
import SearchPage from './pages/Search'
import { SongsPage } from './pages/Songs'
import { PlaylistsPage, PlaylistDetail } from './pages/Playlists'
import Profile from './pages/Profile'
function Protected() {
  const { session, loading } = useAuth()
  if (loading) return <div className="grid min-h-screen place-items-center text-white/60">Loading…</div>
  return session ? <Layout/> : <Navigate to="/login" replace/>
}
export default function App() {
  return <AuthProvider><PlayerProvider><Routes>
    <Route path="/login" element={<AuthPage/>}/><Route path="/reset" element={<AuthPage initial="reset"/>}/>
    <Route element={<Protected/>}>
      <Route index element={<Home/>}/><Route path="search" element={<SearchPage/>}/>
      <Route path="songs" element={<SongsPage mode="all" title="Telugu Songs"/>}/>
      <Route path="favorites" element={<SongsPage mode="favorites" title="Favorites"/>}/>
      <Route path="recent" element={<SongsPage mode="recent" title="Recently Played"/>}/>
      <Route path="playlists" element={<PlaylistsPage/>}/><Route path="playlists/:id" element={<PlaylistDetail/>}/>
      <Route path="profile" element={<Profile/>}/></Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></PlayerProvider></AuthProvider>
}
