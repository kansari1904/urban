import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import FlightBookingPage from './pages/FlightDetails'
import { Route, Routes } from 'react-router-dom'

function App() {

  return (
    <>
     <Routes>
       <Route path='/' element={<Home/>}/>
       <Route path='/flights' element={<FlightBookingPage />} />
     </Routes>
    </>
  )
}

export default App
