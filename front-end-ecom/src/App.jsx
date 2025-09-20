import React from 'react'
import {Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Colection from './pages/Colection'
import Cart from './pages/Cart'
import Login from './pages/login'
import Orders from './pages/Orders'
import PlaceOrders from './pages/PlaceOrder'
import Product from './pages/product'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import { ToastContainer, toast } from 'react-toastify';
import About from './components/About'
import Contact from './pages/Contact'

const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>

      <ToastContainer />
      <Navbar />
      <SearchBar />

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/collection' element={<Colection/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/about' element={<About />} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/place-order' element={<PlaceOrders/>}/>
        <Route path='/product/:productId' element={<Product/>}/>
        <Route path='/Orders' element={<Orders/>}/>
        <Route path='/contact' element={<Contact/>}/> 

      </Routes>
      <Footer />
      
    </div>
  )
}

export default App
