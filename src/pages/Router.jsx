import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './HomePage'
import ServicePage from './ServicePage'
import ShopPage from './ShopPage'
import AboutUsPage from './AboutUsPage'

export default function Router() {
  return (
  
        
      <Routes>
        <Route path="/home" element={<HomePage/>}/>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/service" element={<ServicePage/>}/>
        <Route path="/shop" element={<ShopPage/>}/>
        <Route path="/about" element={<AboutUsPage/>}/>
      </Routes>
    
  )
}
