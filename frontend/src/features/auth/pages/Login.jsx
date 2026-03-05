import React, { useState } from "react";
import "../styles/auth.scss";
import useAuth from "../hooks/useAuth";
import {useNavigate} from 'react-router-dom'


const Login = () => {
  const [usernameEmail, setUsernameEmail] = useState("");
  const [password, setPassword] = useState("");
  let {error,loading,handleLogin}=useAuth()
  let navigate=useNavigate()

  const handleSubmit = async(e) => {
    e.preventDefault();
    let res=await handleLogin(usernameEmail,password)
    if(res){
      navigate('/')
    }
    
  };

  return (
    <div className="auth-app">
      <div className="auth-container">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Login to your account</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <div className="error-box">
              {error}
            </div>
          )}
          <div className="input-group">
            <input
              type="text"
              placeholder="Username or Email"
              value={usernameEmail}
              onChange={(e) => setUsernameEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>

        <div className="auth-footer">
          Dont Have an Account? <p onClick={()=>navigate('/register')} > Register</p> 
        </div>
      </div>
    </div>
  );
};

export default Login;