import React, { useEffect, useState } from "react";
import FlightForm from "../components/FlightForm";
import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";
import { MdFlight } from "react-icons/md";
import responsedata from "../responsedata.json"

// Dummy data for demonstration

console.log(responsedata)

const airlines = [
    // { name: "Indigo", price: 3500, refund: "Partially Refundable", logo: "🛩️", notRefundable: false },
    // { name: "SpiceJet", price: 4000, refund: "Not Refundable", logo: "✈️", notRefundable: true },
    // { name: "Akasa Air", price: 2450, refund: "Partially Refundable", logo: "🛫", notRefundable: false },
    // { name: "Air India Express", price: 3257, refund: "Not Refundable", logo: "🛬", notRefundable: true },
    // { name: "Indigo", price: 5980, refund: "Partially Refundable", logo: "🛩️", notRefundable: false },
    // { name: "Air India", price: 2550, refund: "Not Refundable", logo: "✈️", notRefundable: true },
    responsedata
];
console.log(airlines)

const filters = {
    stop: ["Direct", "1 Stop", "2 Stop"],
    price: { min: 175, max: 1375 },
    airlines: ["Bangladesh Airlines", "Saudi Airlines", "Flydubai", "Emirates", "Qatar Airways", "Air India"],
    duration: { min: 40, max: 320 },
    baggage: ["25 KG", "30 KG", "40 KG"],
    airports: ["Dubai International", "Sharjah", "Abu Dhabi", "Ras Al Khaimah"],
};

// Top navigation and search
function TopBar() {
    return (
        <div className="flex flex-col bg-gradient-to-tl from-cyan-900 to-blue-200 p-6 rounded-b-xl shadow">
            <div className="flex items-center gap-4 mb-2">
                <button className="px-3 py-1 bg-cyan-700 text-white rounded shadow font-medium">Flight</button>
                <button className="px-3 py-1 bg-white rounded shadow text-cyan-700 font-medium">Car</button>
            </div>
            <div className="flex flex-wrap gap-4 items-center bg-white p-4 rounded shadow-lg">
                <input placeholder="From" defaultValue="DEL" className="px-3 py-2 border rounded text-sm w-32" />
                <input placeholder="To" defaultValue="BOM" className="px-3 py-2 border rounded text-sm w-32" />
                <input type="date" defaultValue="2025-08-21" className="px-3 py-2 border rounded text-sm w-36" />
                <select className="px-3 py-2 border rounded text-sm w-32">
                    <option>1 Person</option>
                    <option>2 Person</option>
                </select>
                <div className="flex gap-3 items-center">
                    <label>
                        <input type="radio" name="tripType" className="accent-cyan-700" /> Round-trip
                    </label>
                    <label>
                        <input type="radio" name="tripType" className="accent-cyan-700" /> Multi-city
                    </label>
                    <label>
                        <input type="radio" name="tripType" className="accent-cyan-700" defaultChecked /> One-way
                    </label>
                </div>
                <div className="flex gap-2 items-center">
                    <button className="bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-xs font-semibold">Economy</button>
                    <button className="bg-cyan-700 text-white px-3 py-1 rounded-full text-xs font-semibold">Business class</button>
                    <button className="bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-xs font-semibold">Fast Class</button>
                </div>
                <button className="ml-auto bg-cyan-700 text-white px-8 py-2 rounded-full font-semibold shadow hover:bg-cyan-900">
                    Search
                </button>
            </div>
            
        </div>
    );
}

// Left filters sidebar
function FilterSidebar() {
    const [price, setPrice] = useState(filters.price.max);

    return (
        <div className="w-64 bg-white rounded-xl shadow px-6 py-4 flex flex-col gap-6">
            <div>
                <div className="font-semibold mb-2">Stop</div>
                {filters.stop.map((s, i) => (
                    <div className="flex items-center gap-2" key={i}>
                        <input type="checkbox" className="accent-cyan-700" />
                        <span className="text-gray-600 text-sm">{s}</span>
                        <span className="ml-auto text-xs text-gray-500">INR{" "}{285 + i * 20}</span>
                    </div>
                ))}
            </div>
            <div>
                <div className="font-semibold mb-2">Price</div>
                <input
                    type="range"
                    min={filters.price.min}
                    max={filters.price.max}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>INR{filters.price.min}</span>
                    <span>INR{filters.price.max}</span>
                </div>
            </div>
            <div>
                <div className="font-semibold mb-2">Airlines</div>
                {filters.airlines.map((a, i) => (
                    <div className="flex items-center gap-2" key={i}>
                        <input type="checkbox" className="accent-cyan-700" />
                        <span className="text-gray-600 text-sm">{a}</span>
                        <span className="ml-auto text-xs text-gray-500">INR{255 + i * 40}</span>
                    </div>
                ))}
            </div>
            <div>
                <div className="font-semibold mb-2">Duration</div>
                <input type="range" min={filters.duration.min} max={filters.duration.max} className="w-full" />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>40m</span>
                    <span>5h 20m</span>
                </div>
            </div>
            <div>
                <div className="font-semibold mb-2">Baggage Allowance</div>
                {filters.baggage.map((b, i) => (
                    <div className="flex items-center gap-2" key={i}>
                        <input type="radio" name="bag" className="accent-cyan-700" />
                        <span className="text-gray-600 text-sm">{b}</span>
                        <span className="ml-auto text-xs text-gray-500">{1 + i} luggage</span>
                    </div>
                ))}
            </div>
            <div>
                <div className="font-semibold mb-2">Arrival Airports</div>
                {filters.airports.map((a, i) => (
                    <div className="flex items-center gap-2" key={i}>
                        <input type="checkbox" className="accent-cyan-700" />
                        <span className="text-gray-600 text-sm">{a}</span>
                        <span className="ml-auto text-xs text-gray-500">£{210 + i * 23}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

// One result row/card
function FlightResultCard({ data }) {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);

    const [flights, setFlights] = useState([1]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const origin = queryParams.get("origin");
    const destination = queryParams.get("destination");
    const departureDate = queryParams.get("departureDate");
    const returnDate = queryParams.get("returnDate");
    const adults = queryParams.get("adults");
    const children = queryParams.get("children");
    const infants = queryParams.get("infants");
    const bookingClass = queryParams.get("class");

    // useEffect(() => {
    //     const fetchFlights = async () => {
    //         setLoading(true);
    //         try {
    //             const response = await axios.post(
    //                 "http://192.168.1.11:3291/api/search-flightscopy",
    //                 {
    //                     origin,
    //                     destination,
    //                     departureDate,
    //                     returnDate,
    //                     adults,
    //                     children,
    //                     infants,
    //                     bookingClass,
    //                 }
    //             );
    //             setFlights(response.data?.trip || []);
    //         } catch (err) {
    //             setError("❌ Failed to fetch flights.");
    //         } finally {
    //             setLoading(false);
    //         }
    //     };
    //     fetchFlights();
    // }, [origin, destination, departureDate, returnDate, adults, children, infants, bookingClass]);

    return (
            <>
                <div className="flex flex-col gap-4">
                    {loading && <p className="text-blue-500">Loading flights...</p>}
                    {error && <p className="text-red-500">{error}</p>}
                    {!loading && flights.length === 0 && (
                        <p className="text-gray-600">No flights found.</p>
                    )}

                    {airlines.map((f, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-between bg-blue-200/60 rounded-xl shadow px-6 py-4"
                        >
                            {/* Airline Info */}
                            <div className="flex items-center gap-3">
                                <div className="text-3xl">
                                    <MdFlight />
                                </div>
                                <div>
                                    <div className="font-semibold text-gray-700">{f.legs} Airlines</div>
                                    <div
                                        className={`text-xs mt-1 ${f.notRefundable ? "text-pink-600" : "text-green-600"
                                            }`}
                                    >
                                        {f.refund}
                                    </div>
                                </div>
                            </div>

                            {/* Origin */}
                            <div className="flex flex-col items-center gap-1">
                                <div className="font-semibold text-gray-700">{f.departureTime}</div>
                                <div className="text-xs text-gray-500">{origin}</div>
                            </div>

                            {/* Duration */}
                            <div className="flex flex-col items-center text-gray-500">
                                <span className="text-xs">56 minutes</span>
                                <span className="text-xs">Non Stop</span>
                            </div>

                            {/* Destination */}
                            <div className="flex flex-col items-center gap-1">
                                <div className="font-semibold text-gray-700">{f.arrivalTime}</div>
                                <div className="text-xs text-gray-500">{destination}</div>
                            </div>

                            {/* Price */}
                            <div className="text-xl font-bold text-cyan-700">INR {f.price}</div>

                            {/* Button */}
                            <button className="bg-cyan-700 text-white px-6 py-2 rounded-full font-semibold shadow hover:bg-cyan-900 text-sm">
                                Flight Details
                            </button>
                        </div>
                    ))}
                </div>
            </>

    );
}

// Main results with recommendation tabs
function FlightResultList() {
    const [tab, setTab] = useState("Recommended");
    const tabOrder = [
        { label: "Recommended", price: 355 },
        { label: "Cheapest", price: 198 },
        { label: "Fastest", price: 245 },
        { label: "Short By", price: "" },
    ];
    return (
        <div className="flex-1">
            <div className="flex items-center justify-between py-3">
                <div className="flex gap-2">
                    {tabOrder.map((t, idx) => (
                        <button
                            key={t.label}
                            className={`px-4 py-2 rounded-full font-semibold text-sm transition shadow ${tab === t.label
                                ? "bg-cyan-700 text-white"
                                : "bg-white border text-cyan-700"
                                }`}
                            onClick={() => setTab(t.label)}
                        >
                            {t.label} {t.price && <span className="ml-1">£{t.price}</span>}
                        </button>
                    ))}
                </div>
                <span className="text-gray-500 text-sm">25 of 25 Results</span>
            </div>
            {/* List of cards */}
            {airlines.map((f, i) => (
                <FlightResultCard data={f} key={i} />
            ))}
        </div>
    );
}



// Footer offer card and links
function Footer() {
    return (
        <div className="mt-8 bg-gradient-to-r from-cyan-900 to-blue-700 rounded-xl py-8 px-10 flex items-center justify-between text-white shadow">
            <div>
                <div className="text-xl font-bold mb-2">Don't miss a great deal</div>
                <div className="mb-4 text-sm">Stay one step ahead. Find the best value travel with the latest offers and updates!</div>
                <button className="bg-white text-cyan-700 px-6 py-2 rounded-full font-semibold shadow">
                    Get email alerts
                </button>
            </div>
            {/* Replace with your own SVG/art */}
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
                <button className="bg-gray-100 px-3 py-2 rounded">App Store</button>
                <button className="bg-gray-100 px-3 py-2 rounded">Google Play</button>
            </div>
        </div>
    );
}

export default function FlightBookingPage() {
    return (
        <div className="bg-gray-100 min-h-screen p-8">
            <div className="max-w-[1440px] mx-auto">
                <TopBar />

                <div className="flex gap-8 mt-8">
                    <FilterSidebar />
                    <FlightResultList />
                </div>

                <Footer />
                <BottomLinks />
            </div>
        </div>
    );
}
