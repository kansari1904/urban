import React from "react";
import logo from '../assets/logo.png'

const Navbar = () => (
    <nav className="w-full max-w-7xl mx-auto px-8 py-4 flex items-center justify-between absolute top-6 left-1/2 -translate-x-1/2 z-20
    bg-blue-200/60 backdrop-blur-md rounded-xl shadow-lg">
        {/* Logo */}
        <div className="flex items-center">
            <img src={logo} alt="logo" className='w-28 sm:w-32' />
            
        </div>
        {/* Center nav */}
        <ul className="flex space-x-8 font-semibold text-lg text-white">
            <li className="hover:text-blue-600 cursor-pointer">Flights</li>
            <li className="hover:text-blue-600 cursor-pointer">Hotels</li>
            <li className="hover:text-blue-600 cursor-pointer">Cars</li>
            <li className="hover:text-blue-600 cursor-pointer">Deals</li>
        </ul>
        {/* Login */}
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
            Log In
        </button>
    </nav>

);

export default Navbar;
