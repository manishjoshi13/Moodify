import {createBrowserRouter} from 'react-router-dom'
import Login from './features/auth/pages/Login'
import Register from './features/auth/pages/Register'
import MoodDetector from './features/moodDetect/pages/MoodDetector'
import Protected from './features/auth/components/Protected'
import Home from './pages/Home'
import Playlist from './features/songs/pages/Playlist'


let router= createBrowserRouter([
    {
        path:"/",
        element:<Protected><Home></Home></Protected>

    },
    {
        path:"/register",
        element:<Register/>

    },
    {
        path:"/login",
        element:<Login/>

    },
    {
        path:"/detect",
        element:<Protected><MoodDetector/></Protected>
    },
    {
        path:"/playlist",
        element:<Protected><Playlist/></Protected>
    }
])

export default router;