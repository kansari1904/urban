import React, { useEffect, useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { MdFlight, MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import BookModel from "../components/BookModel";


const parseFlightData = (flightResponse) => {
    // Check if the response has the trip array structure
    const trips = flightResponse?.trip || flightResponse || [];
    
    if (!Array.isArray(trips)) return [];
    
    return trips.map((trip, index) => {
        const leg = Array.isArray(trip.legs) ? trip.legs[0] : trip.legs; // take first leg if array
        
        const fareInfo = trip.fareInfo ?? leg?.FareInfo;
        const passengerType = trip.passengerTypes?.[0] || trip.passengerTypes;

        // Parse times
        const departureTime = new Date(leg?.DepartureTime);
        const arrivalTime = new Date(leg?.ArrivalTime);
        
        // Calculate duration in minutes
        const durationMinutes = parseInt(leg?.FlightTime) || 0;
        
        // Format times
        const formatTime = (date) => {
            return date.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: false 
            });
        };

        // Determine stop information
        const stops = Array.isArray(trip.legs) ? trip.legs.length - 1 : 0;
        const stopType = stops === 0 ? 'Direct' : stops === 1 ? '1 Stop' : `${stops} Stops`;

        // Parse price - handle both string and number formats
        const parsePrice = (priceStr) => {
            if (!priceStr) return 0;
            const numStr = priceStr.toString().replace(/[INR,]/g, '');
            return parseFloat(numStr) || 0;
        };

        return {
            id: trip.tripKey || leg?.Key || `flight-${index}`,
            airline: leg?.["air:CodeshareInfo"]?._ || `Carrier ${leg?.Carrier}`,
            flightNumber: leg?.FlightNumber,
            carrierCode: leg?.Carrier,
            origin: leg?.Origin,
            destination: leg?.Destination,
            departureTime: departureTime ? formatTime(departureTime) : null,
            arrivalTime: arrivalTime ? formatTime(arrivalTime) : null,
            departureFull: departureTime,
            arrivalFull: arrivalTime,
            duration: durationMinutes,
            price: parsePrice(trip.AggregatedTotalPrice || trip.TotalPrice),
            basePrice: parsePrice(trip.AggregatedBasePrice || trip.BasePrice),
            taxes: parsePrice(trip.AggregatedTaxes || trip.Taxes),
            stops,
            stopType,
            refundable: passengerType?.Refundable === "true",
            aircraft: leg?.Equipment || "N/A",
            fareFamily: fareInfo?.FareFamily || "Regular Fare",
            bookingCount: parseInt(leg?.BookingCount) || 0,
            cabinClass: leg?.CabinClass,
            status: leg?.Status,
            via: Array.isArray(trip.legs) && trip.legs.length > 1 ? trip.legs[0].Destination : null
        };
    });
};


// Function to fetch data from responsedata.json
const searchFlights = async (searchParams) => {
    try {
        // Option 1: Fetch from public folder (recommended for production)
        const response = await fetch('/responsedata.json');
        if (!response.ok) {
            throw new Error('Failed to fetch flight data');
        }
        const data = await response.json();
        return parseFlightData(data);
        
        
        // Option 2: If you import the JSON file directly (uncomment if needed)
        // import responseData from '../responsedata.json';
        // return parseFlightData(responseData);
        
    } catch (error) {
        console.error('Error fetching flights:', error);
        // Return empty array or fallback data
        return [];
    }
};

// Top navigation and search
function TopBar({ onSearch, searchCriteria, onSearchCriteriaChange }) {
    const [fromValue, setFromValue] = useState(searchCriteria.origin || "");
    const [toValue, setToValue] = useState(searchCriteria.destination || "");
    const [dateValue, setDateValue] = useState(searchCriteria.date || "2025-08-25");
    const [passengers, setPassengers] = useState(searchCriteria.passengers || "1 Person");
    const [tripType, setTripType] = useState(searchCriteria.tripType || "One-way");
    const [selectedClass, setSelectedClass] = useState(searchCriteria.class || "Economy");

    const handleSearch = () => {
        if (!fromValue.trim() || !toValue.trim()) {
            alert("Please enter both departure and destination locations");
            return;
        }

        if (!dateValue) {
            alert("Please select a departure date");
            return;
        }

        const criteria = {
            origin: fromValue.trim().toUpperCase(),
            destination: toValue.trim().toUpperCase(),
            date: dateValue,
            passengers,
            tripType,
            class: selectedClass
        };

        onSearchCriteriaChange(criteria);
        onSearch(criteria);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className="flex flex-col bg-[#eb7424] p-6 rounded-b-xl shadow">
            <div className="flex items-center gap-4 mb-2">
                <button className="px-3 py-1 bg-blue-500 text-white rounded shadow font-medium">Flight</button>
                <button className="px-3 py-1 bg-white rounded shadow text-cyan-700 font-medium">Car</button>
            </div>
            <div className="flex flex-wrap gap-4 items-center bg-white p-4 rounded shadow-lg">
                <input 
                    placeholder="From (e.g., DEL, BOM)" 
                    value={fromValue}
                    onChange={(e) => setFromValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="px-3 py-2 border rounded text-sm w-32 focus:border-cyan-500 focus:outline-none" 
                />
                <input 
                    placeholder="To (e.g., HYD, BOM)" 
                    value={toValue}
                    onChange={(e) => setToValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="px-3 py-2 border rounded text-sm w-32 focus:border-cyan-500 focus:outline-none" 
                />
                <input 
                    type="date" 
                    value={dateValue}
                    onChange={(e) => setDateValue(e.target.value)}
                    className="px-3 py-2 border rounded text-sm w-36 focus:border-cyan-500 focus:outline-none" 
                />
                <select 
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="px-3 py-2 border rounded text-sm w-32 focus:border-cyan-500 focus:outline-none"
                >
                    <option>1 Person</option>
                    <option>2 Person</option>
                    <option>3 Person</option>
                    <option>4 Person</option>
                </select>
                <div className="flex gap-3 items-center">
                    <label className="cursor-pointer">
                        <input 
                            type="radio" 
                            name="tripType" 
                            value="Round-trip"
                            checked={tripType === "Round-trip"}
                            onChange={(e) => setTripType(e.target.value)}
                            className="accent-cyan-700" 
                        /> Round-trip
                    </label>
                    <label className="cursor-pointer">
                        <input 
                            type="radio" 
                            name="tripType" 
                            value="Multi-city"
                            checked={tripType === "Multi-city"}
                            onChange={(e) => setTripType(e.target.value)}
                            className="accent-cyan-700" 
                        /> Multi-city
                    </label>
                    <label className="cursor-pointer">
                        <input 
                            type="radio" 
                            name="tripType" 
                            value="One-way"
                            checked={tripType === "One-way"}
                            onChange={(e) => setTripType(e.target.value)}
                            className="accent-cyan-700" 
                        /> One-way
                    </label>
                </div>
                <div className="flex gap-2 items-center">
                    <button 
                        onClick={() => setSelectedClass("Economy")}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                            selectedClass === "Economy" 
                                ? "bg-cyan-700 text-white" 
                                : "bg-cyan-100 text-cyan-800 hover:bg-cyan-200"
                        }`}
                    >
                        Economy
                    </button>
                    <button 
                        onClick={() => setSelectedClass("Business")}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                            selectedClass === "Business" 
                                ? "bg-cyan-700 text-white" 
                                : "bg-cyan-100 text-cyan-800 hover:bg-cyan-200"
                        }`}
                    >
                        Business
                    </button>
                    <button 
                        onClick={() => setSelectedClass("First Class")}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                            selectedClass === "First Class" 
                                ? "bg-cyan-700 text-white" 
                                : "bg-cyan-100 text-cyan-800 hover:bg-cyan-200"
                        }`}
                    >
                        First Class
                    </button>
                </div>
                <button 
                    onClick={handleSearch}
                    className="ml-auto bg-blue-500 text-white px-8 py-2 rounded-full font-semibold shadow hover:bg-cyan-900 transition transform hover:scale-105"
                >
                    Search
                </button>
            </div>
        </div>
    );
}

// Left filters sidebar
function FilterSidebar({ filters, onFiltersChange, flights }) {
    // Get unique airlines from current flights
    const uniqueAirlines = useMemo(() => {
        const airlines = new Set(flights.map(flight => flight.airline));
        return Array.from(airlines).sort();
    }, [flights]);

    // Get price range from current flights
    const priceRange = useMemo(() => {
        if (flights.length === 0) return { min: 0, max: 50000 };
        const prices = flights.map(flight => flight.price).filter(p => p > 0);
        if (prices.length === 0) return { min: 0, max: 50000 };
        return {
            min: Math.floor(Math.min(...prices)),
            max: Math.ceil(Math.max(...prices))
        };
    }, [flights]);

    // Get duration range from current flights
    const durationRange = useMemo(() => {
        if (flights.length === 0) return { min: 60, max: 600 };
        const durations = flights.map(flight => flight.duration).filter(d => d > 0);
        if (durations.length === 0) return { min: 60, max: 600 };
        return {
            min: Math.min(...durations),
            max: Math.max(...durations)
        };
    }, [flights]);

    const handleStopChange = (stopType) => {
        const newStops = filters.selectedStops.includes(stopType)
            ? filters.selectedStops.filter(s => s !== stopType)
            : [...filters.selectedStops, stopType];
        onFiltersChange({ ...filters, selectedStops: newStops });
    };

    const handleAirlineChange = (airline) => {
        const newAirlines = filters.selectedAirlines.includes(airline)
            ? filters.selectedAirlines.filter(a => a !== airline)
            : [...filters.selectedAirlines, airline];
        onFiltersChange({ ...filters, selectedAirlines: newAirlines });
    };

    // Get stop counts
    const getStopCounts = () => {
        const counts = { "Direct": 0, "1 Stop": 0, "2+ Stops": 0 };
        flights.forEach(flight => {
            if (flight.stops === 0) {
                counts["Direct"]++;
            } else if (flight.stops === 1) {
                counts["1 Stop"]++;
            } else {
                counts["2+ Stops"]++;
            }
        });
        return counts;
    };

    const stopCounts = getStopCounts();

    // Get airline counts
    const getAirlineCounts = () => {
        const counts = {};
        flights.forEach(flight => {
            counts[flight.airline] = (counts[flight.airline] || 0) + 1;
        });
        return counts;
    };

    const airlineCounts = getAirlineCounts();

    return (
        <div className="w-64 bg-white rounded-xl shadow px-6 py-4 flex flex-col gap-6 max-h-fit">
            {/* Stops Filter */}
            <div>
                <div className="font-semibold mb-3">Stops</div>
                {Object.entries(stopCounts).map(([stopType, count]) => (
                    count > 0 && (
                        <div className="flex items-center gap-2 mb-2" key={stopType}>
                            <input 
                                type="checkbox" 
                                className="accent-cyan-700"
                                checked={filters.selectedStops.includes(stopType)}
                                onChange={() => handleStopChange(stopType)}
                            />
                            <span className="text-gray-600 text-sm flex-1">{stopType}</span>
                            <span className="text-xs text-gray-500">({count})</span>
                        </div>
                    )
                ))}
            </div>

            {/* Price Filter */}
            <div>
                <div className="font-semibold mb-3">Max Price: ₹{filters.maxPrice.toLocaleString()}</div>
                <input
                    type="range"
                    min={priceRange.min}
                    max={priceRange.max}
                    value={filters.maxPrice}
                    onChange={(e) => onFiltersChange({ ...filters, maxPrice: Number(e.target.value) })}
                    className="w-full accent-cyan-700"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>₹{priceRange.min.toLocaleString()}</span>
                    <span>₹{priceRange.max.toLocaleString()}</span>
                </div>
            </div>

            {/* Airlines Filter */}
            <div>
                <div className="font-semibold mb-3">Airlines</div>
                <div className="max-h-32 overflow-y-auto">
                    {uniqueAirlines.map((airline) => (
                        <div className="flex items-center gap-2 mb-2" key={airline}>
                            <input 
                                type="checkbox" 
                                className="accent-cyan-700"
                                checked={filters.selectedAirlines.includes(airline)}
                                onChange={() => handleAirlineChange(airline)}
                            />
                            <span className="text-gray-600 text-sm flex-1">{airline}</span>
                            <span className="text-xs text-gray-500">({airlineCounts[airline]})</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Duration Filter */}
            <div>
                <div className="font-semibold mb-3">Max Duration: {Math.floor(filters.maxDuration / 60)}h {filters.maxDuration % 60}m</div>
                <input 
                    type="range" 
                    min={durationRange.min} 
                    max={durationRange.max} 
                    value={filters.maxDuration}
                    onChange={(e) => onFiltersChange({ ...filters, maxDuration: Number(e.target.value) })}
                    className="w-full accent-cyan-700" 
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>{Math.floor(durationRange.min / 60)}h {durationRange.min % 60}m</span>
                    <span>{Math.floor(durationRange.max / 60)}h {durationRange.max % 60}m</span>
                </div>
            </div>

            {/* Refundable Filter */}
            <div>
                <div className="font-semibold mb-3">Refund Policy</div>
                <div className="flex flex-col gap-2">
                    <label className="flex items-center gap-2">
                        <input 
                            type="radio" 
                            name="refundable" 
                            className="accent-cyan-700"
                            checked={!filters.refundableOnly}
                            onChange={() => onFiltersChange({ ...filters, refundableOnly: false })}
                        />
                        <span className="text-gray-600 text-sm">All Flights</span>
                    </label>
                    <label className="flex items-center gap-2">
                        <input 
                            type="radio" 
                            name="refundable" 
                            className="accent-cyan-700"
                            checked={filters.refundableOnly}
                            onChange={() => onFiltersChange({ ...filters, refundableOnly: true })}
                        />
                        <span className="text-gray-600 text-sm">Refundable Only</span>
                    </label>
                </div>
            </div>

            {/* Clear Filters */}
            <button 
                onClick={() => onFiltersChange({
                    selectedStops: [],
                    selectedAirlines: [],
                    maxPrice: priceRange.max,
                    maxDuration: durationRange.max,
                    refundableOnly: false
                })}
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-200 transition"
            >
                Clear All Filters
            </button>
        </div>
    );
}

// Pagination component
function Pagination({ currentPage, totalPages, onPageChange }) {
    const getVisiblePages = () => {
        const pages = [];
        const maxVisible = 7;
        
        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 4) {
                for (let i = 1; i <= 5; i++) {
                    pages.push(i);
                }
                pages.push('...');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 3) {
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 4; i <= totalPages; i++) {
                    pages.push(i);
                }
            } else {
                pages.push(1);
                pages.push('...');
                for (let i = currentPage - 1; i <= currentPage + 1; i++) {
                    pages.push(i);
                }
                pages.push('...');
                pages.push(totalPages);
            }
        }
        
        return pages;
    };

    if (totalPages <= 1) return null;

    const visiblePages = getVisiblePages();

    return (
        <div className="flex items-center justify-center gap-2 mt-6">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg transition ${
                    currentPage === 1
                        ? 'text-gray-400 cursor-not-allowed'
                        : 'text-cyan-700 hover:bg-cyan-50'
                }`}
            >
                <MdKeyboardArrowLeft size={20} />
                Previous
            </button>

            <div className="flex gap-1">
                {visiblePages.map((page, index) => (
                    <button
                        key={index}
                        onClick={() => typeof page === 'number' ? onPageChange(page) : null}
                        disabled={page === '...'}
                        className={`w-10 h-10 rounded-lg transition ${
                            page === currentPage
                                ? 'bg-cyan-700 text-white'
                                : page === '...'
                                ? 'text-gray-400 cursor-default'
                                : 'text-cyan-700 hover:bg-cyan-50'
                        }`}
                    >
                        {page}
                    </button>
                ))}
            </div>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg transition ${
                    currentPage === totalPages
                        ? 'text-gray-400 cursor-not-allowed'
                        : 'text-cyan-700 hover:bg-cyan-50'
                }`}
            >
                Next
                <MdKeyboardArrowRight size={20} />
            </button>
        </div>
    );
}

// Flight result card
function FlightResultCard({ flight }) {
    const formatDuration = (minutes) => {
        if (!minutes || minutes === 0) return "N/A";
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
    };

    const formatPrice = (price) => {
        if (!price || price === 0) return "Price not available";
        return `₹${Math.round(price).toLocaleString()}`;
    };

    return (
        <div className="flex items-center justify-between bg-beige-300 rounded-xl border-1 border-amber-500 shadow px-6 py-4 mb-4 hover:shadow-lg transition-shadow">
            {/* Airline Info */}
            <div className="flex items-center gap-3">
                <div className="text-3xl">
                    <MdFlight />
                </div>
                <div>
                    <div className="font-semibold text-gray-700">
                        {flight.airline} {flight.flightNumber}
                    </div>
                    <div className="text-xs text-gray-500">
                        {flight.carrierCode} • {flight.fareFamily}
                    </div>
                    <div className={`text-xs mt-1 ${!flight.refundable ? "text-pink-600" : "text-green-600"}`}>
                        {flight.refundable ? "Refundable" : "Not Refundable"}
                    </div>
                    <div className="text-xs text-gray-400">
                        Aircraft: {flight.aircraft} • {flight.bookingCount} seats available
                    </div>
                    {flight.via && (
                        <div className="text-xs text-blue-600">Via: {flight.via}</div>
                    )}
                </div>
            </div>

            {/* Origin */}
            <div className="flex flex-col items-center gap-1">
                <div className="font-semibold text-gray-700">{flight.departureTime}</div>
                <div className="text-xs text-gray-500">{flight.origin}</div>
            </div>

            {/* Duration and Stops */}
            <div className="flex flex-col items-center text-gray-500">
                <span className="text-xs">{formatDuration(flight.duration)}</span>
                <span className="text-xs">{flight.stopType}</span>
                {flight.stops > 0 && (
                    <span className="text-xs text-blue-600">
                        {flight.stops} stop{flight.stops > 1 ? 's' : ''}
                    </span>
                )}
            </div>

            {/* Destination */}
            <div className="flex flex-col items-center gap-1">
                <div className="font-semibold text-gray-700">{flight.arrivalTime}</div>
                <div className="text-xs text-gray-500">{flight.destination}</div>
            </div>

            {/* Price */}
            <div className="text-right">
                <div className="text-xl font-bold text-cyan-700">
                    {formatPrice(flight.price)}
                </div>
                <div className="text-xs text-gray-500">
                    Base: {formatPrice(flight.basePrice)} + Tax: {formatPrice(flight.taxes)}
                </div>
                <div className="text-xs text-gray-400 mt-1">
                    {flight.cabinClass}
                </div>
            </div>

            {/* Button */}
            {/* <button className="bg-blue-500 text-white px-6 py-2 rounded-full font-semibold shadow hover:bg-cyan-900 text-sm transition">
                Book Now
            </button> */}
            <div>
                <BookModel />
            </div>
        </div>
    );
}

// Main results with sorting and pagination
function FlightResultList({ flights }) {
    const [sortBy, setSortBy] = useState("recommended");
    const [currentPage, setCurrentPage] = useState(1);
    const flightsPerPage = 10;

    // Sort flights
    const sortedFlights = useMemo(() => {
        const flightsCopy = [...flights];
        
        switch (sortBy) {
            case "cheapest":
                return flightsCopy.sort((a, b) => (a.price || 999999) - (b.price || 999999));
            case "fastest":
                return flightsCopy.sort((a, b) => (a.duration || 999) - (b.duration || 999));
            case "departure":
                return flightsCopy.sort((a, b) => {
                    if (!a.departureFull || !b.departureFull) return 0;
                    return a.departureFull.getTime() - b.departureFull.getTime();
                });
            default:
                // Recommended: balance of price and duration
                return flightsCopy.sort((a, b) => {
                    const scoreA = ((a.price || 999999) / 1000) + ((a.duration || 999) / 100);
                    const scoreB = ((b.price || 999999) / 1000) + ((b.duration || 999) / 100);
                    return scoreA - scoreB;
                });
        }
    }, [flights, sortBy]);

    // Pagination
    const totalPages = Math.ceil(sortedFlights.length / flightsPerPage);
    const startIndex = (currentPage - 1) * flightsPerPage;
    const currentFlights = sortedFlights.slice(startIndex, startIndex + flightsPerPage);

    useEffect(() => {
        setCurrentPage(1);
    }, [flights, sortBy]);

    const tabOrder = [
        { key: "recommended", label: "Recommended" },
        { key: "cheapest", label: "Cheapest" },
        { key: "fastest", label: "Fastest" },
        { key: "departure", label: "Departure Time" },
    ];

    return (
        <div className="flex-1">
            <div className="flight-results flex items-center justify-between py-3 mb-4">
                <div className="flex gap-2 flex-wrap">
                    {tabOrder.map((tab) => (
                        <button
                            key={tab.key}
                            className={`px-4 py-2 rounded-full font-semibold text-sm transition shadow ${
                                sortBy === tab.key
                                    ? "bg-cyan-700 text-white"
                                    : "bg-white border text-cyan-700 hover:bg-cyan-50"
                            }`}
                            onClick={() => setSortBy(tab.key)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
                <div className="flex flex-col items-end gap-1">
                    <span className="text-gray-500 text-sm">
                        Showing {startIndex + 1}-{Math.min(startIndex + flightsPerPage, sortedFlights.length)} of {sortedFlights.length} flights
                    </span>
                    {totalPages > 1 && (
                        <span className="text-gray-400 text-xs">
                            Page {currentPage} of {totalPages}
                        </span>
                    )}
                </div>
            </div>
            
            {flights.length === 0 && (
                <div className="text-center py-12">
                    <div className="text-gray-400 text-6xl mb-4">✈️</div>
                    <p className="text-gray-600 text-lg mb-2">No flights found</p>
                    <p className="text-gray-500 text-sm">Try searching for a different route or date</p>
                </div>
            )}

            <div className="flex flex-col gap-4">
                {currentFlights.map((flight) => (
                    <FlightResultCard flight={flight} key={flight.id} />
                ))}
            </div>

            <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </div>
    );
}

// Footer components
function Footer() {
    return (
        <div className="mt-8 bg-gradient-to-r from-cyan-900 to-blue-700 rounded-xl py-8 px-10 flex items-center justify-between text-white shadow">
            <div>
                <div className="text-xl font-bold mb-2">Don't miss a great deal</div>
                <div className="mb-4 text-sm">Stay one step ahead. Find the best value travel with the latest offers and updates!</div>
                <button className="bg-white text-cyan-700 px-6 py-2 rounded-full font-semibold shadow hover:bg-cyan-800 hover:text-white transition">
                    Get email alerts
                </button>
            </div>
            <div className="text-6xl">✈️</div>
        </div>
    );
}

function BottomLinks() {
    return (
        <div className="flex flex-col md:flex-row justify-between items-center py-8 text-xs text-gray-400 bg-white border-t mt-6">
            <div className="flex gap-8">
                <div>
                    <div className="font-bold text-gray-600 mb-2">Contact</div>
                    <div>Help/FAQ</div>
                    <div>Affiliates</div>
                    <div>Hotel Owners</div>
                    <div>Advertise with us</div>
                </div>
                <div>
                    <div className="font-bold text-gray-600 mb-2">Explore</div>
                    <div>Airport Directory</div>
                    <div>Airlines Directory</div>
                    <div>Flight Schedule</div>
                    <div>Hotel Chains</div>
                </div>
            </div>
            <div className="mt-4 md:mt-0 flex gap-2">
                <button className="bg-gray-100 px-3 py-2 rounded hover:bg-gray-200 transition">App Store</button>
                <button className="bg-gray-100 px-3 py-2 rounded hover:bg-gray-200 transition">Google Play</button>
            </div>
        </div>
    );
}

// Main component
export default function FlightBookingPage() {
    const location = useLocation();
    const [searchCriteria, setSearchCriteria] = useState({
        origin: "",
        destination: "",
        date: "2025-08-25",
        passengers: "1 Person",
        tripType: "One-way",
        class: "Economy"
    });

    const [searchResults, setSearchResults] = useState([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const [filters, setFilters] = useState({
        selectedStops: [],
        selectedAirlines: [],
        maxPrice: 50000,
        maxDuration: 600,
        refundableOnly: false
    });

    // Parse URL params on component mount
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const origin = params.get('origin');
        const destination = params.get('destination');
        const departureDate = params.get('departureDate');
        const adults = params.get('adults');
        const flightClass = params.get('class');

        if (origin && destination) {
            const criteria = {
                origin: origin.toUpperCase(),
                destination: destination.toUpperCase(),
                date: departureDate || "2025-08-25",
                passengers: `${adults || 1} Person${parseInt(adults || 1) > 1 ? 's' : ''}`,
                tripType: "One-way",
                class: flightClass || "Economy"
            };
            
            setSearchCriteria(criteria);
            handleSearch(criteria);
        }
    }, [location.search]);

    const handleSearch = async (criteria) => {
        setIsLoading(true);
        setHasSearched(true);
        setError(null);
        
        try {
            // Prepare search parameters
            const searchParams = {
                origin: criteria.origin,
                destination: criteria.destination,
                departureDate: criteria.date,
                passengers: criteria.passengers,
                class: criteria.class,
                tripType: criteria.tripType
            };

            // Call the flight search function
            const flights = await searchFlights(searchParams);
            setSearchResults(flights);
            
            // Reset filters for new search
            if (flights.length > 0) {
                const maxPrice = Math.max(...flights.map(f => f.price).filter(p => p > 0));
                const maxDuration = Math.max(...flights.map(f => f.duration).filter(d => d > 0));
                setFilters(prev => ({
                    ...prev,
                    selectedStops: [],
                    selectedAirlines: [],
                    maxPrice: maxPrice || 50000,
                    maxDuration: maxDuration || 600
                }));
            }
        } catch (err) {
            setError('Failed to load flight data. Please try again.');
            console.error('Search error:', err);
        } finally {
            setIsLoading(false);
        }
    };

    // Apply filters to search results
    const filteredFlights = useMemo(() => {
        return searchResults.filter(flight => {
            // Filter by stops
            if (filters.selectedStops.length > 0) {
                if (!filters.selectedStops.includes(flight.stopType)) return false;
            }

            // Filter by airlines
            if (filters.selectedAirlines.length > 0) {
                if (!filters.selectedAirlines.includes(flight.airline)) return false;
            }

            // Filter by price
            if (flight.price > 0 && flight.price > filters.maxPrice) return false;

            // Filter by duration
            if (flight.duration > 0 && flight.duration > filters.maxDuration) return false;

            // Filter by refundable
            if (filters.refundableOnly && !flight.refundable) return false;

            return true;
        });
    }, [searchResults, filters]);

    return (
        <div className="bg-gray-100 min-h-screen p-8">
            <div className="max-w-[1440px] mx-auto">
                <TopBar 
                    onSearch={handleSearch}
                    searchCriteria={searchCriteria}
                    onSearchCriteriaChange={setSearchCriteria}
                />

                {/* Loading indicator */}
                {isLoading && (
                    <div className="mt-8 text-center">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-700"></div>
                        <p className="mt-2 text-gray-600">Searching for flights...</p>
                        <p className="text-sm text-gray-500 mt-1">
                            {searchCriteria.origin} → {searchCriteria.destination}
                        </p>
                    </div>
                )}

                {/* Error message */}
                {error && (
                    <div className="mt-6 p-4 bg-red-50 rounded-lg border-l-4 border-red-400">
                        <div className="flex">
                            <div className="text-red-400 text-xl mr-3">⚠️</div>
                            <div>
                                <h3 className="text-lg font-semibold text-red-800">Search Error</h3>
                                <p className="text-sm text-red-700">{error}</p>
                                <button 
                                    onClick={() => handleSearch(searchCriteria)}
                                    className="mt-2 text-red-800 hover:text-red-900 text-sm font-medium underline"
                                >
                                    Try Again
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Search results header */}
                {hasSearched && !isLoading && !error && (
                    <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-cyan-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">
                                    Search Results
                                </h3>
                                <p className="text-sm text-gray-600">
                                    {searchCriteria.origin} → {searchCriteria.destination} 
                                    {searchCriteria.date && ` • ${new Date(searchCriteria.date).toLocaleDateString()}`}
                                    {searchCriteria.passengers && ` • ${searchCriteria.passengers}`}
                                    {searchCriteria.class && ` • ${searchCriteria.class}`}
                                </p>
                                <p className="text-xs text-gray-500">
                                    Found {searchResults.length} flights matching your criteria
                                    {filteredFlights.length !== searchResults.length && 
                                        ` (${filteredFlights.length} after filters)`
                                    }
                                </p>
                            </div>
                            <button 
                                onClick={() => {
                                    setHasSearched(false);
                                    setSearchResults([]);
                                    setError(null);
                                    setSearchCriteria({
                                        origin: "",
                                        destination: "",
                                        date: "2025-08-25",
                                        passengers: "1 Person",
                                        tripType: "One-way",
                                        class: "Economy"
                                    });
                                }}
                                className="text-cyan-700 hover:text-cyan-900 text-sm font-medium"
                            >
                                Clear Search
                            </button>
                        </div>
                    </div>
                )}

                {/* Main content */}
                {!isLoading && !error && (
                    <>
                        {hasSearched && searchResults.length > 0 ? (
                            <div className="flex gap-8 mt-8">
                                <FilterSidebar 
                                    filters={filters} 
                                    onFiltersChange={setFilters}
                                    flights={searchResults}
                                />
                                <FlightResultList flights={filteredFlights} />
                            </div>
                        ) : hasSearched && searchResults.length === 0 ? (
                            <div className="mt-8 text-center py-12">
                                <div className="text-gray-400 text-6xl mb-4">✈️</div>
                                <p className="text-gray-600 text-lg mb-2">No flights found for this route</p>
                                <p className="text-gray-500 text-sm">
                                    Try searching for {searchCriteria.origin} to {searchCriteria.destination} on a different date
                                </p>
                            </div>
                        ) : (
                            <div className="mt-8 text-center py-12">
                                <div className="text-gray-400 text-6xl mb-4">🔍</div>
                                <p className="text-gray-600 text-lg mb-2">Search for flights</p>
                                <p className="text-gray-500 text-sm">
                                    Enter your departure and destination cities to find available flights
                                </p>
                            </div>
                        )}
                    </>
                )}

                <Footer />
                <BottomLinks />
            </div>
        </div>
    );
}
