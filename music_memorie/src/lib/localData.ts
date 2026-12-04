export type Song = {
  id: string; title: string; audio_url: string; duration: number; category: string;
  artists: { name: string } | null; albums: { title: string; cover_url: string } | null
}
export const CATEGORIES = ['Melody','Love','Mass','Devotional','Sad','Old Classics','Folk','Movie']
export const fmt = (s:number) => Number.isFinite(s) ? `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}` : '0:00'

const KEY = 'music_memorie_data_v1'
type User = { id:string; name:string; email:string; password:string }
type Playlist = { id:string; name:string; songIds:string[]; createdAt:number }
type Store = { users:User[]; currentUserId:string|null; favorites:Record<string,string[]>; recent:Record<string,string[]>; playlists:Record<string,Playlist[]> }
const seed:Song[] = [
 ['1','Morning Raagam','Melody',372,1,'Demo Singer One','Sunrise Sessions'],
 ['2','Prema Prayanam','Love',425,2,'Demo Singer One','Sunrise Sessions'],
 ['3','Godavari Gaanam','Folk',344,3,'Demo Singer Two','Godavari Evenings'],
 ['4','Bhakti Dhaara','Devotional',305,4,'Demo Singer Two','Godavari Evenings'],
 ['5','Mass Beat','Mass',353,5,'Demo Singer Three','Festival Nights'],
 ['6','Old Is Gold','Old Classics',365,6,'Demo Singer Three','Festival Nights'],
].map(([id,title,category,duration,n,artist,album])=>({
 id:String(id), title:String(title), category:String(category), duration:Number(duration),
 audio_url:`https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${n}.mp3`,
 artists:{name:String(artist)}, albums:{title:String(album),cover_url:`https://picsum.photos/seed/mm${n}/400/400`}
}))
const empty = ():Store => ({users:[],currentUserId:null,favorites:{},recent:{},playlists:{}})
export function getStore():Store {
 try { const raw=localStorage.getItem(KEY); return raw?{...empty(),...JSON.parse(raw)}:empty() } catch { return empty() }
}
export function saveStore(s:Store) { localStorage.setItem(KEY,JSON.stringify(s)) }
export function currentUser() { const s=getStore(); return s.users.find(u=>u.id===s.currentUserId)||null }
export function register(name:string,email:string,password:string) {
 const s=getStore(); if(s.users.some(u=>u.email.toLowerCase()===email.toLowerCase())) throw new Error('An account with this email already exists.')
 const user={id:crypto.randomUUID(),name,email,password}; s.users.push(user); s.currentUserId=user.id; saveStore(s); return user
}
export function login(email:string,password:string) {
 const s=getStore(), user=s.users.find(u=>u.email.toLowerCase()===email.toLowerCase()&&u.password===password)
 if(!user) throw new Error('Invalid email or password. Please sign up first.')
 s.currentUserId=user.id; saveStore(s); return user
}
export function logout() { const s=getStore(); s.currentUserId=null; saveStore(s) }
export function updateName(name:string) { const s=getStore(),u=s.users.find(x=>x.id===s.currentUserId); if(u){u.name=name;saveStore(s)} }
export function getSongs() { return seed }
export function getFavorites() { const s=getStore(),u=s.currentUserId; return seed.filter(x=>(s.favorites[u||'']||[]).includes(x.id)) }
export function toggleFavorite(id:string) { const s=getStore(),u=s.currentUserId||'guest',a=s.favorites[u]||[]; s.favorites[u]=a.includes(id)?a.filter(x=>x!==id):[...a,id]; saveStore(s) }
export function getRecent() { const s=getStore(),u=s.currentUserId; return (s.recent[u||'']||[]).map(id=>seed.find(x=>x.id===id)).filter(Boolean) as Song[] }
export function addRecent(id:string) { const s=getStore(),u=s.currentUserId||'guest'; s.recent[u]=[id,...(s.recent[u]||[]).filter(x=>x!==id)].slice(0,40); saveStore(s) }
export function getPlaylists() { const s=getStore(); return s.playlists[s.currentUserId||'']||[] }
export function createPlaylist(name:string) { const s=getStore(),u=s.currentUserId||'guest'; s.playlists[u]=[ {id:crypto.randomUUID(),name,songIds:[],createdAt:Date.now()},...(s.playlists[u]||[]) ]; saveStore(s) }
export function getPlaylist(id:string) { return getPlaylists().find(x=>x.id===id) }
export function renamePlaylist(id:string,name:string) { const s=getStore(),p=(s.playlists[s.currentUserId||'']||[]).find(x=>x.id===id); if(p){p.name=name;saveStore(s)} }
export function deletePlaylist(id:string) { const s=getStore(),u=s.currentUserId||'guest'; s.playlists[u]=(s.playlists[u]||[]).filter(x=>x.id!==id); saveStore(s) }
export function addSongToPlaylist(pid:string,sid:string) { const s=getStore(),p=(s.playlists[s.currentUserId||'']||[]).find(x=>x.id===pid); if(!p) return false; if(p.songIds.includes(sid)) return false; p.songIds.push(sid);saveStore(s);return true }
export function removeSongFromPlaylist(pid:string,sid:string) { const s=getStore(),p=(s.playlists[s.currentUserId||'']||[]).find(x=>x.id===pid); if(p){p.songIds=p.songIds.filter(x=>x!==sid);saveStore(s)} }
export function songsInPlaylist(id:string) { const p=getPlaylist(id); return seed.filter(x=>p?.songIds.includes(x.id)) }
