import { useEffect, useState } from 'react'
import { Heart, ListPlus, Play, Plus } from 'lucide-react'
import { Song, fmt, getFavorites, getPlaylists, toggleFavorite, addSongToPlaylist } from '../lib/localData'
import { usePlayer } from '../context/Player'
export default function SongList({songs,onChange,extra}:{songs:Song[];onChange?:()=>void;extra?:(s:Song)=>React.ReactNode}) {
 const {play,song:cur,enqueue}=usePlayer()
 const [favs,setFavs]=useState<Set<string>>(new Set()),[lists,setLists]=useState<{id:string;name:string}[]>([])
 const refresh=()=>{setFavs(new Set(getFavorites().map(s=>s.id)));setLists(getPlaylists())}
 useEffect(()=>{refresh();window.addEventListener('music-data-change',refresh);return()=>window.removeEventListener('music-data-change',refresh)},[])
 const fav=(s:Song)=>{toggleFavorite(s.id);refresh();window.dispatchEvent(new Event('music-data-change'));onChange?.()}
 const addTo=(s:Song,pid:string)=>{if(!pid)return;alert(addSongToPlaylist(pid,s.id)?'Added to playlist':'Already in that playlist.');window.dispatchEvent(new Event('music-data-change'))}
 if(!songs.length)return <p className="rounded-2xl bg-white/5 p-8 text-center text-white/60">Nothing here yet.</p>
 return <ul className="space-y-1">{songs.map(s=><li key={s.id} className={`group flex items-center gap-3 rounded-xl p-2 hover:bg-white/10 ${cur?.id===s.id?'bg-fuchsia-500/20':''}`}>
 <button onClick={()=>play(s,songs)} aria-label={`Play ${s.title}`} className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg"><img src={s.albums?.cover_url||''} alt="" className="h-full w-full object-cover"/><span className="absolute inset-0 hidden place-items-center bg-black/60 group-hover:grid"><Play size={18} fill="white"/></span></button>
 <div className="min-w-0 flex-1"><p className="truncate font-bold">{s.title}</p><p className="truncate text-sm text-white/60">{s.artists?.name} • {s.albums?.title}</p></div>
 <span className="hidden text-sm text-white/50 sm:block">{fmt(s.duration)}</span>{extra?.(s)}
 <button onClick={()=>enqueue(s)} title="Add to queue" className="p-2 text-white/60 hover:text-white"><ListPlus size={18}/></button>
 <label className="relative p-2 text-white/60 hover:text-white" title="Add to playlist"><Plus size={18}/><select value="" onChange={e=>addTo(s,e.target.value)} className="absolute inset-0 w-full cursor-pointer opacity-0"><option value="">Add to playlist…</option>{lists.map(l=><option key={l.id} value={l.id} className="text-black">{l.name}</option>)}</select></label>
 <button onClick={()=>fav(s)} aria-label="Favorite" className="p-2"><Heart size={18} className={favs.has(s.id)?'fill-pink-500 text-pink-500':'text-white/60'}/></button>
 </li>)}</ul>
}
