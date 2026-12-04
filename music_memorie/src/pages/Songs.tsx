import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Song, CATEGORIES, getSongs, getFavorites, getRecent } from '../lib/localData'
import SongList from '../components/SongList'
import { usePlayer } from '../context/Player'
export const useSongs=(mode:'all'|'favorites'|'recent',cat?:string|null)=>{
 const [songs,setSongs]=useState<Song[]>([]),[loading,setLoading]=useState(true)
 const load=()=>{let rows=mode==='all'?getSongs():mode==='favorites'?getFavorites():getRecent();if(cat)rows=rows.filter(s=>s.category===cat);setSongs(rows);setLoading(false)}
 useEffect(()=>{load();const h=()=>load();window.addEventListener('music-data-change',h);return()=>window.removeEventListener('music-data-change',h)},[mode,cat])
 return {songs,loading,error:'',reload:load}
}
export function SongsPage({mode,title}:{mode:'all'|'favorites'|'recent';title:string}) {
 const [sp]=useSearchParams(),cat=sp.get('cat'),{songs,loading}=useSongs(mode,cat),{play}=usePlayer()
 return <div><div className="mb-4 flex items-center gap-4"><h2 className="font-display text-3xl font-bold">{cat?`${title}: ${cat}`:title}</h2>{songs.length>0&&<button className="btn" onClick={()=>play(songs[0],songs)}>Play all</button>}</div>
 {mode==='all'&&<div className="mb-4 flex flex-wrap gap-2"><Link to="/songs" className="rounded-full bg-white/10 px-3 py-1 text-sm">All</Link>{CATEGORIES.map(c=><Link key={c} to={`/songs?cat=${encodeURIComponent(c)}`} className={`rounded-full px-3 py-1 text-sm ${cat===c?'grad text-black':'bg-white/10'}`}>{c}</Link>)}</div>}
 {loading?<p className="text-white/60">Loading…</p>:<SongList songs={songs}/>}</div>
}
