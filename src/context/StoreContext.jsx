import { createContext, useState } from "react";
import { food_list } from "../assets/assets";
import { assets } from "../assets/assets";

export const Storecontext= createContext(null);

const StoreContextProvider=(props)=>
{
    const [counter,setCounter]=useState({});

    const addToCart = (itemId) => {
        setCounter((prev) => {
            const newCounter = {...prev};           
            if (!newCounter[itemId]) {
                newCounter[itemId] = 1;               
            } else {
                newCounter[itemId] += 1;
            }
            return newCounter;
        });
    };
    
    const removeFromCart = (itemId) => {
        setCounter((prev) => {
            const newCounter = {...prev};
            
            if (newCounter[itemId]) {
                newCounter[itemId] -= 1;
            }
            return newCounter;
        });
    };
    

     const contextValue={
        food_list,
        removeFromCart,
        setCounter,counter,addToCart,assets
    }

    return(
        <Storecontext.Provider value={contextValue}>
            {props.children}
        </Storecontext.Provider>
    )
}
export default StoreContextProvider
