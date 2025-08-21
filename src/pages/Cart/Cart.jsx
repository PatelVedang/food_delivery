import React, { useContext } from 'react'
import { Storecontext } from '../../context/StoreContext'
import './CartCss.css'
import { assets } from '../../assets/assets';


const Cart = () => {

  const{food_list,removeFromCart,counter}=useContext(Storecontext);

  return (
    <div style={{marginTop:"70px",marginBottom:"70px"}}>     
      <div className="CartItem">
        <p>Item</p>
        <p>Name</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr/>
      {food_list.map((item,index)=>{
        if(counter[item._id])
        {
          return(
            <>
            <div className="CartItem">
                <img src={item.image}></img>
                <p>{item.name}</p>
                <p>{item.price}</p>
                <p>{counter[item._id]}</p>
                <p>{counter[item._id]*item.price}</p>
                <p style={{cursor:"pointer"}} onClick={()=>removeFromCart(item._id)}> x </p>
            </div>
            <hr/>
            </>
          )
        }
      })}
      <div className="totalContainer">
        <div className="total">
          <>
          <div className="totalItems">
            <p>SubTotal</p>
            <p>0</p>
          </div>
          <hr style={{color:"black",width:"100%"}}/>
          </>
          <div className="totalItems">
            <p>Delivery</p>
            <p>2</p>
          </div>
          <hr style={{color:"black",width:"100%"}}/>
          <div className="totalItems">
            <p>Total</p>
            <p>0</p>
          </div>
          <hr style={{color:"black",width:"100%"}}/>
          <div className="">
          <button style={{width:"100%"}}>Proceed To Pay</button>
          </div>

        </div>

        <div className="promoCode" >
          <div style={{marginLeft:"30%"}}>
          <p>IF you Have Promocode Please enter here</p><br/>
          <input type='text' placeholder='promocode'></input>
          <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
