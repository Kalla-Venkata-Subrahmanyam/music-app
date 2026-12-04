import { useState } from 'react'
import { useAuth } from '../context/Auth'
import { getPlaylists, updateName } from '../lib/localData'
import { useSongs } from './Songs'
import SongList from '../components/SongList'
export default function Profile() {
 const {session,name,signOut,refresh}=useAuth(),[newName,setNewName]=useState(name),[msg,setMsg]=useState('')
 const favs=useSongs('favorites'),recent=useSongs('recent')
 const save=()=>{if(!newName.trim())return;updateName(newName.trim());refresh();setMsg('Saved')}
 return <div className="space-y-6"><div className="flex items-center gap-4">
 <div className="grad grid h-24 w-24 place-items-center rounded-full font-display text-4xl font-bold text-black">{name[0]?.toUpperCase()}</div>
 <div><h2 className="font-display text-3xl font-bold">{name}</h2><p className="text-white/60">{session?.user.email}</p><p className="text-sm text-white/60">{getPlaylists().length} playlists • {favs.songs.length} favorites</p></div></div>
 <div className="max-w-sm space-y-2"><h3 className="font-bold">Account settings</h3><input className="inp" value={newName} onChange={e=>setNewName(e.target.value)}/>
 <div className="flex items-center gap-3"><button className="btn" onClick={save}>Save name</button><span className="text-sm text-emerald-300">{msg}</span></div>
 <button onClick={signOut} className="rounded-full border border-white/30 px-5 py-2 font-bold hover:bg-white/10">Log out</button></div>
 <section><h3 className="mb-2 font-bold">Favorite songs</h3><SongList songs={favs.songs.slice(0,5)}/></section>
 <section><h3 className="mb-2 font-bold">Recently played</h3><SongList songs={recent.songs.slice(0,5)}/></section></div>
}
