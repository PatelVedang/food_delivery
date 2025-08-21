import React from 'react'
import './HeaderCss.css'

const Header = () => {
  return (
    <div style={{display:"flex",justifyContent:"center"}}>
    <div className='containerr'>    
    <div className='items'>
        <p  className="orderline">Order your food from here</p>
        <p style={{width:"70%",fontSize:"20px"}}>Visual Studio Code (VS Code) supports multiple cursors, which allows you to make simultaneous edits. Here are some common ways to use multi-cursor functionality: Visual Studio Code (VS Code) supports multiple cursors, which allows you to make simultaneous edits. Here are some common ways to use mult</p>
        <p><button className='view_more'> VIEW MENU</button></p>
    </div>
    </div>
    </div>
  )
}

export default Header
