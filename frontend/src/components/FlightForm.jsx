import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CiLocationOn } from "react-icons/ci";
import { BsCalendarDate } from "react-icons/bs";
import { IoIosSearch } from "react-icons/io";

export default function FlightForm() {
    const navigate = useNavigate();
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [departureDate, setDepartureDate] = useState('');
    const [returnDate, setReturnDate] = useState('');
    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);
    const [infants, setInfants] = useState(0);
    const [bookingClass, setBookingClass] = useState('Economy');

    const handleOnSubmit = (e) => {
        e.preventDefault();
        navigate(
            `/flights?origin=${origin}&destination=${destination}&departureDate=${departureDate}&returnDate=${returnDate}&adults=${adults}&children=${children}&infants=${infants}&class=${bookingClass}`
        );
    };
    

    return (
        <div className="w-full max-w-5xl rounded-2xl shadow-lg px-8 py-6 flex flex-col gap-4 relative z-10 bg-blue-200/60 backdrop-blur-md border border-gray-100">

            {/* Top Tabs */}
            <div className="flex space-x-6 mb-2 items-center justify-center">
                <button className="px-6 py-1 rounded-full border-2 border-orange-400 text-orange-500 font-semibold bg-white shadow-sm focus:outline-none">
                    One Way
                </button>
                <button className="px-6 py-1 rounded-full text-gray-700 font-semibold hover:bg-gray-50">
                    Round Trip
                </button>
                <button className="px-6 py-1 rounded-full text-gray-700 font-semibold hover:bg-gray-50">
                    Multi City
                </button>
            </div>

            {/* Main Form */}
            <form onSubmit={handleOnSubmit} className="flex justify-between items-start">
                {/* Left Side (Inputs in 2 Rows) */}
                <div className="flex flex-col flex-1 space-y-4">

                    {/* Row 1: From, To, Departure */}
                    <div className="flex flex-wrap md:flex-nowrap md:space-x-4">
                        {/* From */}
                        <div className="flex flex-col flex-1 min-w-[150px]">
                            <label className="text-sm text-gray-500 mb-1 ml-2">From</label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-orange-500">
                                    <CiLocationOn />
                                </span>
                                <input
                                    type="text"
                                    placeholder="Enter origin"
                                    value={origin}
                                    onChange={e => setOrigin(e.target.value)}
                                    className="pl-10 pr-3 py-2 w-full border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-300 bg-gray-50"
                                />
                            </div>
                        </div>

                        {/* To */}
                        <div className="flex flex-col flex-1 min-w-[150px]">
                            <label className="text-sm text-gray-500 mb-1 ml-2">To</label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-orange-500">
                                    <CiLocationOn />
                                </span>
                                <input
                                    type="text"
                                    placeholder="Enter destination"
                                    value={destination}
                                    onChange={e => setDestination(e.target.value)}
                                    className="pl-10 pr-3 py-2 w-full border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-300 bg-gray-50"
                                />
                            </div>
                        </div>

                        {/* Departure */}
                        <div className="flex flex-col flex-1 min-w-[140px]">
                            <label className="text-sm text-gray-500 mb-1 ml-2">Departure</label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-orange-500">
                                    <BsCalendarDate />
                                </span>
                                <input
                                    type="date"
                                    value={departureDate}
                                    onChange={e => setDepartureDate(e.target.value)}
                                    className="placeholder-opacity-70 pl-10 pr-3 py-2 w-full border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-300 bg-gray-50"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Row 2: Adults, Children, Infants, Class */}
                    <div className="flex flex-wrap md:flex-nowrap md:space-x-4">
                        {/* Adults */}
                        <div className="flex flex-col flex-1 min-w-[100px]">
                            <label className="text-sm text-gray-500 mb-1 ml-2">Adults</label>
                            <select
                                value={adults}
                                onChange={e => setAdults(Number(e.target.value))}
                                className="pl-3 pr-3 py-2 w-full border border-gray-200 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-300"
                            >
                                <option>1</option>
                                <option>2</option>
                                <option>3</option>
                            </select>
                        </div>

                        {/* Children */}
                        <div className="flex flex-col flex-1 min-w-[100px]">
                            <label className="text-sm text-gray-500 mb-1 ml-2">Children</label>
                            <select
                                value={children}
                                onChange={e => setChildren(Number(e.target.value))}
                                className="pl-3 pr-3 py-2 w-full border border-gray-200 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-300"
                            >
                                <option>0</option>
                                <option>1</option>
                                <option>2</option>
                            </select>
                        </div>

                        {/* Infants */}
                        <div className="flex flex-col flex-1 min-w-[100px]">
                            <label className="text-sm text-gray-500 mb-1 ml-2">Infants</label>
                            <select
                                value={infants}
                                onChange={e => setInfants(Number(e.target.value))}
                                className="pl-3 pr-3 py-2 w-full border border-gray-200 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-300"
                            >
                                <option>0</option>
                                <option>1</option>
                                <option>2</option>
                            </select>
                        </div>

                        {/* Class */}
                        <div className="flex flex-col flex-1 min-w-[150px]">
                            <label className="text-sm text-gray-500 mb-1 ml-2">Class</label>
                            <select
                                value={bookingClass}
                                onChange={e => setBookingClass(e.target.value)}
                                className="pl-3 pr-3 py-2 w-full border border-gray-200 rounded-lg bg-gray-50 focus:ring-2 focus:ring-orange-300"
                            >
                                <option>Economy</option>
                                <option>Premium Economy</option>
                                <option>Business</option>
                                <option>First</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Right Side (Search Button) */}
                <div className="flex items-center justify-center ml-4 mt-15">
                    <button
                        type="submit"
                        className="bg-orange-500 hover:bg-orange-600 text-white font-semibold flex items-center px-8 py-3 rounded-lg shadow transition-all duration-150 min-w-[120px] border-none"
                    >
                        <span className="mr-2">
                            <IoIosSearch />
                        </span>
                        Search
                    </button>
                </div>
            </form>

            {/* Special Fares */}
            <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                <span className="font-medium mr-2">Special Fares (Coming Soon):</span>
                <label className="flex items-center space-x-1">
                    <input type="checkbox" disabled className="rounded border-gray-300" />
                    <span>Student</span>
                </label>
                <label className="flex items-center space-x-1">
                    <input type="checkbox" disabled className="rounded border-gray-300" />
                    <span>Senior Citizen</span>
                </label>
                <label className="flex items-center space-x-1">
                    <input type="checkbox" disabled className="rounded border-gray-300" />
                    <span>Armed Forces</span>
                </label>
            </div>
        </div>
    );
}
