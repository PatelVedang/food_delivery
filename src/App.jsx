import React, { useState } from 'react'
import Navbar from './component/navbar/Navbar'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Home from './pages/home/Home'
import Cart from './pages/Cart/Cart'
import { Route, Routes } from 'react-router'
import Footer from './component/footer/Footer'
import Login from './pages/login/Login'


const App = () => {

  const[LoginState,setLogin]=useState(false);

  return (
    <div>
      {LoginState===true?<Login setLogin={setLogin}/>:<></>}
      <Navbar setLogin={setLogin}/>
      <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/cart' element={<Cart/>}></Route>
      <Route path='/order' element={<PlaceOrder/>}></Route>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
