import React, { useState } from 'react'
import './NavbarCss.css'
import logo from '../../assets/logo.png'
import basket_icon from '../../assets/basket_icon.png'
import search from '../../assets/search_icon.png'
import { Link } from 'react-router'


const Navbar = ({setLogin}) => {

    const[menu,setmenu]=useState("home");

  return (
    <div style={{display:"flex",justifyContent:"center"}}>
    <div className='container'>
      <div className="logo">
    <Link to='/'>  <img src={logo} style={{width:"20vh"}}></img></Link> 
      </div>
      <div className="center">
        <ul className="navbar-menu">
            <Link to='/'  className={menu==="home"?"active":""} onClick={()=>{ setmenu("home")}}>HOME</Link>
            <a href='#explore-menu'  className={menu==="menu"?"active":""} onClick={()=>{ setmenu("menu")}}>MENU</a>
            <a href='#downloadApp'  className={menu==="mobile-app"?"active":""} onClick={()=>{ setmenu("mobile-app")}}>MOBILE-APP</a>
            <a href='#footer'  className={menu==="contact-us"?"active":""}  onClick={()=>{ setmenu("contact-us")}}>CONTACT-US</a>
        </ul>
      </div>
      <div className="left" style={{display:"flex",alignItems:"center",gap:'5vh'}}>
        <img src={search} style={{width:"35%",height:"auto"}}></img>
        <div className="basket" style={{position:"relative"}}>
    <Link to='/cart'><img src={basket_icon} style={{width:"250%",height:"auto"}}></img></Link>
        <div className='dot' ></div>
        </div>
        <button className='login-button' onClick={()=>setLogin(true)}>LOGIN IN</button>      
      </div>
    </div>
    </div>
  )
}

export default Navbar
