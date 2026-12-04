import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Play, Trash2, Pencil, X } from 'lucide-react'
import { Song, getPlaylists, createPlaylist, getPlaylist, renamePlaylist, deletePlaylist, removeSongFromPlaylist, songsInPlaylist } from '../lib/localData'
import SongList from '../components/SongList'
import { usePlayer } from '../context/Player'
const changed=()=>window.dispatchEvent(new Event('music-data-change'))
export function PlaylistsPage() {
 const [lists,setLists]=useState(getPlaylists()),[name,setName]=useState('')
 const load=()=>setLists(getPlaylists());useEffect(()=>{load();window.addEventListener('music-data-change',load);return()=>window.removeEventListener('music-data-change',load)},[])
 const create=(e:React.FormEvent)=>{e.preventDefault();if(!name.trim())return;createPlaylist(name.trim());setName('');load();changed()}
 return <div><h2 className="mb-4 font-display text-3xl font-bold">My Playlists</h2>
 <form onSubmit={create} className="mb-6 flex gap-2"><input className="inp" placeholder="New playlist name" value={name} onChange={e=>setName(e.target.value)}/><button className="btn">Create</button></form>
 {lists.length===0?<p className="rounded-2xl bg-white/5 p-8 text-center text-white/60">No playlists yet. Name one above to get started.</p>:
 <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{lists.map((l,i)=><Link key={l.id} to={`/playlists/${l.id}`} className="grad rounded-2xl p-5 font-display text-xl font-bold text-black transition hover:scale-105" style={{filter:`hue-rotate(${i*40}deg)`}}>{l.name}</Link>)}</div>}</div>
}
export function PlaylistDetail() {
 const {id}=useParams(),nav=useNavigate(),{play}=usePlayer()
 const [name,setName]=useState(''),[songs,setSongs]=useState<Song[]>([]),[loading,setLoading]=useState(true)
 const load=()=>{const p=getPlaylist(id||'');if(!p){nav('/playlists');return}setName(p.name);setSongs(songsInPlaylist(id||''));setLoading(false)}
 useEffect(()=>{load()},[id])
 const rename=()=>{const n=prompt('Rename playlist',name)?.trim();if(n){renamePlaylist(id!,n);setName(n);changed()}}
 const del=()=>{if(confirm(`Delete “${name}”?`)){deletePlaylist(id!);changed();nav('/playlists')}}
 const remove=(s:Song)=>{removeSongFromPlaylist(id!,s.id);load();changed()}
 return <div><div className="mb-4 flex flex-wrap items-center gap-3"><h2 className="font-display text-3xl font-bold">{name}</h2>{songs.length>0&&<button className="btn flex items-center gap-2" onClick={()=>play(songs[0],songs)}><Play size={16}/>Play playlist</button>}
 <button onClick={rename} aria-label="Rename"><Pencil size={18}/></button><button onClick={del} aria-label="Delete" className="text-red-300"><Trash2 size={18}/></button></div>
 {loading?<p className="text-white/60">Loading…</p>:<SongList songs={songs} extra={s=><button onClick={()=>remove(s)} title="Remove from playlist" className="p-2 text-white/60 hover:text-white"><X size={18}/></button>}/>}</div>
}
