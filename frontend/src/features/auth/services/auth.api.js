import axios from 'axios'

let api=axios.create({
    baseURL:"http://localhost:3000/api/auth",
    withCredentials:true,
})

async function register(username,email,password){
    try{
        let res=await api.post('/register',{
        username,email,password
        })
        return res.data

    }
    catch(err){
        throw err
    }
    
}




async function login(usernameEmail,password){
    try{
        let res=await api.post('/login',{
        usernameEmail,password
        })
        return res.data

    }
    catch(err){
        throw err
    }
    
}




async function logout(){
    try{
        let res=await api.post('/logout')
        return res.data

    }
    catch(err){
        throw err
    }
    
}




async function getMe(){
    try{
        let res=await api.get('/get-me')
        return res.data

    }
    catch(err){
        throw err
    }
    
}

export {login,register,logout,getMe}