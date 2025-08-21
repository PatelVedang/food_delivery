import React, { useContext, useState } from 'react'
import './FoodItemCardCss.css'
import { assets } from '../../assets/assets'
import { Storecontext } from '../../context/StoreContext'

const FoodItemCard = ({name,price,id,description,image}) => {

    const {addToCart,removeFromCart,counter}=useContext(Storecontext);

  return (

    <div className='foodCard'>
     <div className="foodImage">
        <img src={image}></img>
     </div>
     <div className="count">

        {!counter[id] ? <img  onClick={()=>addToCart(id)} src={assets.add_icon}></img>
        :<><img onClick={() => addToCart(id)  } src={assets.add_icon_green}></img>
        <p>{counter[id]}</p>
        <img onClick={() =>  removeFromCart(id)  } src={assets.remove_icon_red}></img></>}

     </div>
     <div className="foodName">
       <h2> {name} </h2> 
     </div>

     <div className="foodDescription">
        <p>{description}</p>
     </div>

     <div className="foodPrice">
        <p>${price}</p>
     </div>
    </div> 
  )
}

export default FoodItemCard
