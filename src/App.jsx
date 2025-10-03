import { useState } from 'react'

import './App.css'
import Navbar from './component/navbar'
import Router from './pages/Router'
import HomePage from './pages/HomePage'

function App() {

  return (
    <div className='overflow-x-hidden'>
      <Navbar/>
      <Router/>
      
    </div>
  )
}

export default App
