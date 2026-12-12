import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './component/Navbar'
import Cars from './pages/Cars'
import Booking from './pages/Booking'
import Contact from './pages/Contact'
import Button from './component/Button'
function App() {
  return (
  <>
  
  <BrowserRouter>
  <Navbar />
  
  <Routes>
 <Route path='/' element={<Home />} />
    <Route path='/home' element={<Home />} />
    <Route path='/Car' element={<Cars />} />
    <Route path='/booking' element={<Booking />} />
    <Route path='/Contact' element={<Contact />} />

  </Routes>
  <Button />
  </BrowserRouter>
  
  </>
  )
}

export default App
