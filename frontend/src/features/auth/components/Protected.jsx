import React from 'react'
import useAuth from '../hooks/useAuth'
import { Navigate } from 'react-router-dom'


const Protected = ({children}) => {
    let {user,loading}=useAuth()
    if(loading){
        return <h2>Loading...</h2>
    }
    if(!user){
        return <Navigate to="/login" replace />

    }
  return (
  <>
  {children}
  </>
    
  )
}

export default Protected
