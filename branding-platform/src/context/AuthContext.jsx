import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({children}){
  const [user, setUser] = useState(()=>{
    try{ const raw = localStorage.getItem('bp_user'); return raw?JSON.parse(raw):null }catch(e){return null}
  })

  useEffect(()=>{
    localStorage.setItem('bp_user', JSON.stringify(user))
  },[user])

  const login = ({role, name='Demo User', email}) => setUser({role, name, email})
  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{user, login, logout}}>
      {children}
    </AuthContext.Provider>
  )
}