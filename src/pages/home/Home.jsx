import React, { useState } from 'react'
import Header from '../../component/header/Header'
import Explore from '../../component/ExploreMore/Explore'
import FoodDisplay from '../../component/FoodDisplay/FoodDisplay'
import DownloadBanner from '../../component/downloadapp/DownloadApp'

const Home = () => {
    const[catagory,setCatagory]=useState("all")
  return (
    <div style={{display:"flex", flexDirection:"column",justifyContent:"center"}}>

        <Header/>
        <Explore catagory={catagory} setCatagory={setCatagory}/>
        <FoodDisplay catagory={catagory}/>
        <DownloadBanner/>
    </div>
  )
}

export default Home
