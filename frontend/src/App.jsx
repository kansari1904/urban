import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import FlightBookingPage from './pages/FlightDetails'
import { Route, Routes } from 'react-router-dom'
import Fibooking from './pages/Fibooking'

function App() {
     
  return (

    <>
     <Routes>
       <Route path='/' element={<Home/>}/>
       <Route path='/flights' element={<FlightBookingPage />} />
        <Route path='/fibooking' element={<Fibooking />} />

     </Routes>
    </>
  )
}

export default App
