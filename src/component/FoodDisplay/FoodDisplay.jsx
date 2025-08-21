import React, { useContext } from 'react'
import { Storecontext } from '../../context/StoreContext'
import FoodItemCard from '../food_item_card/FoodItemCard';
import './FoodDisplayCss.css'

const FoodDisplay = ({catagory}) => {

    const {food_list}=useContext(Storecontext);

  return (
    <div className='food-display'>
        <h1>Select from Our menu</h1>

      <div className="food_grid">
      {food_list.map((item, index) => {
    
    if(catagory===item.catagory || catagory==="all")
    {  
    return ( 
    <FoodItemCard key={index} id={item._id} name={item.name} image={item.image} description={item.description} price={item.price}/>
    );
    }
})}


      </div>
    </div>
  )
}

export default FoodDisplay
