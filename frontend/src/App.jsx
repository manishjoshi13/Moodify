import React from 'react'
import MoodDetector from './features/moodDetect/pages/MoodDetector'
import appRouter from './app.routes'
import {RouterProvider} from 'react-router-dom'
import AuthProvider from './features/auth/auth.context'

const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={appRouter}/>
    </AuthProvider>
    
  )
}



export default App
