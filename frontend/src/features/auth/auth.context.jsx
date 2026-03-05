import React, { createContext, useEffect } from 'react'
import { useState } from 'react'
import { getMe } from './services/auth.api'


export const AuthContext=createContext()

const AuthProvider = ({children}) => {
    let [user,setUser]=useState(null)
    let [loading,setLoading]=useState(true)
    let [error,setError]=useState(null)

    useEffect(() => {
      async function checkAuth() {
          try {
              let res = await getMe()
              setUser(res.user)
          } catch (err) {
              setUser(null)
          } finally {
              setLoading(false)
          }
          
      }

      checkAuth()
}, [])

  return (
    <AuthContext.Provider value={{user,setUser,loading,setLoading,error,setError}}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
