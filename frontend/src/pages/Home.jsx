import React from "react";
import Navbar from "../components/Navbar";
import FlightForm from "../components/FlightForm";
import backgroundImg from "../assets/background3.jpg"; 


const Home = () => (
    
    <div
        className="w-screen h-screen min-h-screen flex flex-col relative bg-center bg-cover"
        style={{
            backgroundImage: `url(${backgroundImg})`,
        }}
    >
        <Navbar />
        <div className="flex-1 w-full flex flex-col items-center justify-center pt-20 relative z-10 mt-15">
            {/* Big center headline */}
            <div className="relative flex flex-col items-center mb-2 max-w-4xl ml-auto mt-10 mr-32">
                {/* BIG TEXT */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center text-white tracking-wide uppercase z-0">
                    A Touch of Exotic
                </h1>
                <div className="w-full max-w-4xl ml-auto mt-10 mr-32">
                    <FlightForm />
                </div>
            </div>
            {/* Flight form directly below headline */}
            
        </div>
    </div>

);

export default Home;
