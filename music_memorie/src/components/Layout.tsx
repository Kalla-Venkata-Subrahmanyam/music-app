import { NavLink, Outlet } from 'react-router-dom'
import { Home, Search, Music, ListMusic, Heart, Clock, User, Shuffle, Repeat, SkipBack, SkipForward, Play, Pause, Volume2, VolumeX, X } from 'lucide-react'
import { useState } from 'react'
import { usePlayer } from '../context/Player'
import { fmt } from '../lib/localData'
const nav = [['/',Home,'Home'],['/search',Search,'Search'],['/songs',Music,'Telugu Songs'],['/playlists',ListMusic,'My Playlists'],['/favorites',Heart,'Favorites'],['/recent',Clock,'Recently Played'],['/profile',User,'Profile']] as const
export default function Layout() {
  const p = usePlayer(); const [q,setQ] = useState(false)
  return <div className="flex h-screen flex-col md:flex-row">
    <aside className="flex shrink-0 gap-1 overflow-x-auto bg-black/40 p-3 md:w-60 md:flex-col md:overflow-visible">
      <h1 className="hidden px-3 pb-4 font-display text-2xl font-bold md:block"><span className="bg-gradient-to-r from-pink-400 via-violet-400 to-emerald-300 bg-clip-text text-transparent">music_memorie</span></h1>
      {nav.map(([to,Icon,label])=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2 font-semibold transition ${isActive?'grad text-black':'text-white/70 hover:bg-white/10'}`}><Icon size={18}/><span>{label}</span></NavLink>)}
    </aside>
    <main className="flex-1 overflow-y-auto bg-gradient-to-b from-violet-900/40 to-transparent p-4 pb-32 md:p-8"><Outlet/></main>
    <footer className="fixed inset-x-0 bottom-0 border-t border-white/10 bg-[#0f0b1a]/95 backdrop-blur">
      {p.error && <p className="bg-red-500/20 px-4 py-1 text-center text-sm text-red-200">{p.error}</p>}
      {q && <div className="max-h-48 overflow-y-auto border-b border-white/10 p-3"><p className="mb-1 font-bold">Queue</p>{p.queue.map((s,i)=><div key={s.id} className="flex items-center justify-between py-1 text-sm"><button onClick={()=>p.play(s)} className={s.id===p.song?.id?'text-pink-400':''}>{s.title}</button><button onClick={()=>p.removeFromQueue(i)}><X size={14}/></button></div>)}</div>}
      {p.song ? <div className="flex flex-wrap items-center gap-3 p-3 md:flex-nowrap">
        <div className="flex w-full items-center gap-3 md:w-1/4"><img src={p.song.albums?.cover_url} alt="" className="h-12 w-12 rounded-lg"/><div className="min-w-0"><p className="truncate font-bold">{p.song.title}</p><p className="truncate text-sm text-white/60">{p.song.artists?.name}</p></div></div>
        <div className="flex-1"><div className="flex items-center justify-center gap-4">
          <button onClick={()=>p.setShuffle(!p.shuffle)} aria-label="Shuffle" className={p.shuffle?'text-emerald-300':'text-white/60'}><Shuffle size={18}/></button>
          <button onClick={p.prev} aria-label="Previous"><SkipBack/></button>
          <button onClick={p.toggle} aria-label="Play or pause" className="grad grid h-10 w-10 place-items-center rounded-full text-black">{p.playing?<Pause size={20}/>:<Play size={20}/>}</button>
          <button onClick={p.next} aria-label="Next"><SkipForward/></button>
          <button onClick={()=>p.setRepeat(!p.repeat)} aria-label="Repeat" className={p.repeat?'text-emerald-300':'text-white/60'}><Repeat size={18}/></button></div>
          <div className="flex items-center gap-2 text-xs text-white/60"><span>{fmt(p.time)}</span>
            <input type="range" min={0} max={p.dur||0} step={0.1} value={p.time} onChange={e=>p.seek(+e.target.value)} className="flex-1 accent-fuchsia-400" aria-label="Seek"/><span>{fmt(p.dur)}</span></div></div>
        <div className="hidden w-1/4 items-center justify-end gap-2 md:flex">
          <button onClick={()=>setQ(!q)} className="mr-2 text-sm font-semibold text-white/70">Queue ({p.queue.length})</button>
          <button onClick={()=>p.setMuted(!p.muted)} aria-label="Mute">{p.muted||p.vol===0?<VolumeX size={18}/>:<Volume2 size={18}/>}</button>
          <input type="range" min={0} max={1} step={0.01} value={p.muted?0:p.vol} onChange={e=>p.setVol(+e.target.value)} className="w-24 accent-emerald-300" aria-label="Volume"/></div>
      </div> : <p className="p-4 text-center text-white/50">Pick a song to start listening</p>}
    </footer></div>
}
