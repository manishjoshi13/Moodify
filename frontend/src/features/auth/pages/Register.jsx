import React, { useState } from "react";
import "../styles/auth.scss";
import useAuth from "../hooks/useAuth";
import {useNavigate} from 'react-router-dom'

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

   let {error,loading,handleRegister}=useAuth()
  let navigate=useNavigate()

  const handleSubmit = async(e) => {
    e.preventDefault();
    let res=await handleRegister(username,email,password)
    if(res){
      navigate('/')
    }
    
  };

  return (
    <div className="auth-app">
      <div className="auth-container">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Register to get started</p>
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
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            Register
          </button>
        </form>

        <div className="auth-footer">
          Already Have an Account? <p onClick={()=>navigate('/login')}> Login</p> 
        </div>
      </div>
    </div>
  );
};

export default Register;