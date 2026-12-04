import { useState, FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { login, register } from '../lib/localData'
import { useAuth } from '../context/Auth'
type Mode='login'|'register'|'forgot'|'reset'
export default function AuthPage({initial='login'}:{initial?:Mode}) {
 const [mode,setMode]=useState<Mode>(initial),[f,setF]=useState({name:'',email:'',password:'',confirm:''}),[msg,setMsg]=useState(''),[err,setErr]=useState(''),[busy,setBusy]=useState(false)
 const {session,refresh}=useAuth(),nav=useNavigate()
 if(session&&mode!=='reset') return <Navigate to="/" replace/>
 const set=(k:string)=>(e:React.ChangeEvent<HTMLInputElement>)=>setF({...f,[k]:e.target.value})
 const submit=(e:FormEvent)=>{e.preventDefault();setErr('');setMsg('')
  if(mode==='forgot'||mode==='reset') return setErr('Password reset is not available in offline mode. Please sign up with a new password.')
  if(mode==='register'&&f.password.length<6)return setErr('Password must be at least 6 characters.')
  if(busy)return;setBusy(true)
  try { if(mode==='register')register(f.name.trim(),f.email.trim(),f.password);else login(f.email.trim(),f.password);refresh();nav('/') }
  catch(e){setErr(e instanceof Error?e.message:'Something went wrong.')} finally{setBusy(false)}
 }
 const title={login:'Welcome back',register:'Create your account',forgot:'Reset password',reset:'Choose a new password'}[mode]
 return <div className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_20%_20%,#ff4ecd55,transparent_40%),radial-gradient(circle_at_80%_80%,#22d3a655,transparent_40%)] p-4">
 <form onSubmit={submit} className="w-full max-w-sm space-y-3 rounded-3xl bg-black/50 p-8 backdrop-blur">
 <h1 className="font-display text-3xl font-bold"><span className="bg-gradient-to-r from-pink-400 via-violet-400 to-emerald-300 bg-clip-text text-transparent">music_memorie</span></h1>
 <p className="text-white/70">{title}</p>
 {mode==='register'&&<input className="inp" placeholder="Full name" required value={f.name} onChange={set('name')}/>}
 {mode!=='reset'&&<input className="inp" type="email" placeholder="Email" required value={f.email} onChange={set('email')}/>}
 {mode!=='forgot'&&<input className="inp" type="password" placeholder="Password" required value={f.password} onChange={set('password')}/>}
 {mode==='register'&&<input className="inp" type="password" placeholder="Confirm password" required value={f.confirm} onChange={set('confirm')}/>}
 {mode==='register'&&f.password!==f.confirm&&f.confirm&&<p className="text-sm text-red-300">Passwords do not match.</p>}
 {err&&<p className="text-sm text-red-300">{err}</p>}{msg&&<p className="text-sm text-emerald-300">{msg}</p>}
 <button className="btn w-full" disabled={busy|| (mode==='register'&&f.password!==f.confirm)}>{busy?'Please wait…':{login:'Log in',register:'Sign up',forgot:'Send reset link',reset:'Save password'}[mode]}</button>
 <div className="flex justify-between text-sm text-white/70">
 {mode==='login'?<><button type="button" onClick={()=>{setMode('register');setErr('')}}>New here? Sign up</button><button type="button" onClick={()=>{setMode('forgot');setErr('')}}>Forgot password?</button></>:<button type="button" onClick={()=>{setMode('login');setErr('')}}>Back to log in</button>}
 </div><p className="text-xs text-white/40">Offline demo account: data stays in this browser only.</p>
 </form></div>
}
