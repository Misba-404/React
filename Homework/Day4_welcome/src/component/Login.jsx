import React from "react";
import Navbar from "./navbar";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    function goToHomePage(){
        navigate('/dashboard')
    }
  return (
    <div>
      <Navbar/>  
      <div>Login</div>
      <button className="btn btn-primary" onClick={goToHomePage}>Login (Programmatically)</button>
    </div>
  );
}

export default Login;
