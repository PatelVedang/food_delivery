import React, { useState } from 'react'
import './LoginCss.css'
import { assets } from '../../assets/assets'

const Login = ({setLogin}) => {

    const[loginState,setLoginState]=useState("SignUp");

  return ( 
    <div className="LoginContainer">
        <form className='formContainer'>
        <img  onClick={()=>setLogin(false)}src={assets.cross_icon} alt="" /><br/>
        {loginState==="SignUp"?<input type='text' placeholder='name' required></input>:<></>}    <br/>   
        <input type='text' placeholder='email' required></input><br/>
        <input type='text' placeholder='password' required></input><br/>
        <button>{loginState}</button><br/>
        <input style={{width:"20px",height:"20px"}}type='checkbox'></input>   
        <p>Agree for all terms condition</p>
        {loginState==='SignUp'? <p>Already have account Click on <span style={{color:"red",cursor:"pointer"}} onClick={()=>setLoginState("Login")}>Login</span></p>:
        <p>Create A New Account Click<span style={{color:"red",cursor:"pointer"}} onClick={()=>setLoginState("SignUp")}> Create New</span></p>} 
        </form>    
    </div>
  )
}

export default Login
