import React from 'react'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import NavBar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Payment from './components/Payment'
import Profile from './components/Profile'
import Cart from './components/Cart'
import Home from './components/Home'
import Admin from './components/Admin'
import AddProduct from './components/Addproduct'
import ViewProduct from './components/Viewproduct'


const App = () => {
  return (
    <div>
  
      <Routes>
        <Route path="/lgn" element={<Login/>}/>
        <Route path="/" element={<Signup/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/prof" element={<Profile/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/payment" element={<Payment/>}/>
        <Route path="/admin" element={<Admin/>}/>
        <Route path="/addprdct" element={<AddProduct/>}/>
        <Route path="/viewprdct" element={<ViewProduct/>}/>
      </Routes> 
    </div>
  )
}

export default App
