import { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react'
import { Song, addRecent } from '../lib/localData'
import { useAuth } from './Auth'
type P = { song:Song|null; queue:Song[]; playing:boolean; time:number; dur:number; vol:number; muted:boolean; shuffle:boolean; repeat:boolean; error:string
  play:(s:Song,q?:Song[])=>void; toggle:()=>void; next:()=>void; prev:()=>void; seek:(t:number)=>void; setVol:(v:number)=>void
  setMuted:(m:boolean)=>void; setShuffle:(b:boolean)=>void; setRepeat:(b:boolean)=>void; enqueue:(s:Song)=>void; removeFromQueue:(i:number)=>void }
const Ctx = createContext<P>(null as unknown as P)
export const usePlayer = () => useContext(Ctx)
export function PlayerProvider({children}:{children:ReactNode}) {
  const { session } = useAuth()
  const a = useRef(new Audio()); const [song,setSong] = useState<Song|null>(null); const [queue,setQueue] = useState<Song[]>([])
  const [playing,setPlaying] = useState(false); const [time,setTime] = useState(0); const [dur,setDur] = useState(0)
  const [vol,setVolS] = useState(0.8); const [muted,setMutedS] = useState(false); const [shuffle,setShuffle] = useState(false); const [repeat,setRepeat] = useState(false); const [error,setError] = useState('')
  const st = useRef({song,queue,shuffle,repeat,uid:session?.user.id}); st.current = {song,queue,shuffle,repeat,uid:session?.user.id}

  const load = (s:Song) => {
    setError(''); setSong(s); a.current.src = s.audio_url
    a.current.play().catch(()=>setError(`"${s.title}" can't be played right now.`))
    addRecent(s.id); window.dispatchEvent(new Event('music-data-change'))
  }
  const step = (d:1|-1) => {
    const {song,queue,shuffle} = st.current; if(!song||!queue.length) return
    const i = queue.findIndex(x=>x.id===song.id)
    load(shuffle ? queue[Math.floor(Math.random()*queue.length)] : queue[(i+d+queue.length)%queue.length])
  }
  useEffect(()=>{
    const el = a.current
    el.addEventListener('timeupdate',()=>setTime(el.currentTime)); el.addEventListener('loadedmetadata',()=>setDur(el.duration))
    el.addEventListener('play',()=>setPlaying(true)); el.addEventListener('pause',()=>setPlaying(false))
    el.addEventListener('error',()=>setError('This audio file is unavailable.'))
    el.addEventListener('ended',()=>{ if(st.current.repeat){el.currentTime=0;el.play()} else step(1) })
  },[])
  useEffect(()=>{a.current.volume=vol;a.current.muted=muted},[vol,muted])
  useEffect(()=>{ if(!session){a.current.pause();setSong(null);setQueue([])} },[session])

  const v:P = { song,queue,playing,time,dur,vol,muted,shuffle,repeat,error,
    play:(s,q)=>{ if(q) setQueue(q); else if(!queue.some(x=>x.id===s.id)) setQueue([...queue,s]); load(s) },
    toggle:()=>{ if(!song) return; a.current.paused ? a.current.play().catch(()=>setError('Playback failed.')) : a.current.pause() },
    next:()=>step(1), prev:()=>{ a.current.currentTime>3 ? (a.current.currentTime=0) : step(-1) },
    seek:t=>{a.current.currentTime=t}, setVol:x=>{setVolS(x);setMutedS(false)}, setMuted:setMutedS, setShuffle, setRepeat,
    enqueue:s=>setQueue(q=>q.some(x=>x.id===s.id)?q:[...q,s]), removeFromQueue:i=>setQueue(q=>q.filter((_,j)=>j!==i)) }
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>
}
