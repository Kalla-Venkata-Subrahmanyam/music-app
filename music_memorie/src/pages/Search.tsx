import { useMemo, useState } from 'react'
import { getSongs } from '../lib/localData'
import SongList from '../components/SongList'
export default function SearchPage() {
 const [q,setQ]=useState('')
 const res=useMemo(()=>{const t=q.trim().toLowerCase();return t?getSongs().filter(s=>[s.title,s.category,s.artists?.name,s.albums?.title].some(v=>v?.toLowerCase().includes(t))):[]},[q])
 return <div><h2 className="mb-4 font-display text-3xl font-bold">Search</h2>
 <input autoFocus className="inp mb-4" placeholder="Songs, singers, albums, movies…" value={q} onChange={e=>setQ(e.target.value)}/>
 {q.trim()?(res.length?<SongList songs={res}/>:<p className="text-white/60">No matches for “{q}”.</p>):<p className="text-white/60">Start typing to see results.</p>}</div>
}
