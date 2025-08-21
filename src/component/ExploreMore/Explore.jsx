import React from 'react'
import './ExploreCss.css'
import { menuList } from '../../assets/assets'

const Explore = ({catagory,setCatagory}) => {

  return (
    <div className='explore-menu' >

        <p>Explore our Menu</p>

        <div className='explore-list' id='explore-list'>

        {menuList.map((item,index)=>{
            return(
                <div key={index} onClick={()=>{setCatagory(prev=>prev===item.menu_name?"all":item.menu_name)}} className="explore-list-item">
                    <div>
                    <img className={catagory===item.menu_name?"activee":""} src={item.image} alt=""></img>
                    </div>
                    <div style={{display:"flex",justifyContent:"center"}}>
                    <p style={{fontSize:"18px",fontWeight:"bold"}}>{item.menu_name}</p>
                    </div>
                </div>
                
            )
        })
        }    
        </div> 
    </div>
  )
}

export default Explore
