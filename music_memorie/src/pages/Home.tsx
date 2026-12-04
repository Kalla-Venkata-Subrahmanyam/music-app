import { Link } from 'react-router-dom'
import { useAuth } from '../context/Auth'
import { CATEGORIES } from '../lib/localData'
import SongList from '../components/SongList'
import { useSongs } from './Songs'
const colors = ['from-pink-500 to-rose-500','from-violet-500 to-indigo-500','from-orange-400 to-pink-500','from-emerald-400 to-teal-500','from-sky-400 to-violet-500','from-amber-400 to-orange-500','from-lime-400 to-emerald-500','from-fuchsia-500 to-purple-600']
export default function Home() {
  const { name } = useAuth(); const all = useSongs('all'); const recent = useSongs('recent')
  return <div className="space-y-8">
    <h2 className="font-display text-4xl font-bold">Hi {name}, what shall we listen to?</h2>
    <section><h3 className="mb-3 text-xl font-bold">Browse by mood</h3><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {CATEGORIES.map((c,i)=><Link key={c} to={`/songs?cat=${encodeURIComponent(c)}`} className={`rounded-2xl bg-gradient-to-br ${colors[i]} p-4 font-display text-lg font-bold transition hover:scale-105`}>{c}</Link>)}</div></section>
    {recent.songs.length>0 && <section><h3 className="mb-3 text-xl font-bold">Recently played</h3><SongList songs={recent.songs.slice(0,5)}/></section>}
    <section><h3 className="mb-3 text-xl font-bold">Trending now</h3>{all.loading?<p className="text-white/60">Loading…</p>:all.error?<p className="text-red-300">{all.error}</p>:<SongList songs={all.songs}/>}</section></div>
}
