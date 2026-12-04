import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { currentUser, logout, updateName } from '../lib/localData'
type User = { id:string; name:string; email:string }
type Session = { user:User } | null
const Ctx = createContext<{session:Session;loading:boolean;name:string;refresh:()=>void;signOut:()=>void;saveName:(n:string)=>void}>({session:null,loading:true,name:'',refresh:()=>{},signOut:()=>{},saveName:()=>{}})
export const useAuth = () => useContext(Ctx)
export function AuthProvider({children}:{children:ReactNode}) {
 const [session,setSession]=useState<Session>(null),[loading,setLoading]=useState(true)
 const refresh=()=>{const u=currentUser();setSession(u?{user:{id:u.id,name:u.name,email:u.email}}:null)}
 useEffect(()=>{refresh();setLoading(false)},[])
 const signOut=()=>{logout();refresh()}
 const saveName=(n:string)=>{updateName(n);refresh()}
 const name=session?.user.name||''
 return <Ctx.Provider value={{session,loading,name,refresh,signOut,saveName}}>{children}</Ctx.Provider>
}
