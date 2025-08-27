import React from "react";
import Navbar from "../components/Navbar";
import FlightForm from "../components/FlightForm";
import backgroundImg from "../assets/background3.jpg";
import { motion } from "framer-motion";



const Home = () => (
    
    <div
        className="w-screen h-screen min-h-screen flex flex-col relative bg-center bg-cover"
        style={{
            backgroundImage: `url(${backgroundImg})`,
        }}
    >
        <Navbar />
        
        <div className="flex-1 w-full flex flex-col items-end justify-center pt-20 relative z-10 mt-45">
            {/* Centered headline */}
            <div className="relative flex flex-col items-center mb-2 w-full max-w-4xl px-4 sm:px-6 md:px-8 mr-40">
                {/* BIG TEXT with bounce animation */}
                <motion.h1
                    initial={{ y: -150, opacity: 0 }}   // start above
                    animate={{ y: 0, opacity: 1 }}      // drop into place
                    transition={{
                        type: "spring",
                        stiffness: 60,   // bounce intensity
                        damping: 18,     // smoothness
                        duration: 1.7
                    }}
                    className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-center text-white tracking-wide uppercase"
                >
                    A Touch of Exotic
                </motion.h1>

                {/* Flight form container */}
               
            
                
                <div className="w-full mt-7">
                    <FlightForm />
                </div>
            </div>
        </div>
    </div>
);

export default Home;
