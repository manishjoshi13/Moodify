import { useContext, useEffect } from "react";
import { AuthContext } from  "../auth.context";
import { login, register, getMe, logout } from "../services/auth.api";


function useAuth(){
    
    let {user,setUser,loading,setLoading,error,setError}=useContext(AuthContext)

    async function handleLogin(usernameEmail,password){
        setLoading(true)
        setError(null)

        try{
            let res=await login(usernameEmail,password)
            
            setUser(res.user)
            return true
            
        }
        catch(err){
            setError(err.response?.data?.msg || "Server error")
            return false
            
        }
        finally{
            setLoading(false)
        }
        


    }


    async function handleRegister(username,email,password){
        setLoading(true)
        setError(null)
        try{
            let res=await register(username,email,password)
            setUser(res.user)
            return true
            
        }
        catch(err){ 
             setError(err.response?.data?.msg || "Server error")
             return false
        }
        finally{
            setLoading(false)
        }


    }



    async function handleGetMe(){
        setLoading(true)
        
        try{
            let res=await getMe()
            setUser(res.user)
            return true;
            
        }
        catch(err){
              
              return false;
        }
        finally{
            setLoading(false)
        }


    }

    async function handleLogout(){
        setLoading(true)
        setError(null)
        try{
            let res=await logout()
            setUser(null)
            localStorage.removeItem("mood");
            return true;
            
        }
        catch(err){
              setError(err.response?.data?.msg || "Server error")
              return false
        }
        finally{
            setLoading(false)
        }


    }

    
    return {user,loading,error,handleLogin,handleRegister,handleGetMe,handleLogout}

}
export default useAuth;