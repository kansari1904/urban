import React, { useState, useEffect } from "react";
import { MdFlight } from "react-icons/md";
import { useNavigate } from "react-router-dom";

// -------- PARSER FUNCTION -------- //
function parseFareData(apiResponse) {
    if (!apiResponse?.pricing?.length) return [];

    return apiResponse.pricing.map((pricing) => {
        const info = pricing["air:AirPricingInfo"];
        const fareInfo = info?.["air:FareInfo"]?.[0];
        const brand = fareInfo?.["air:Brand"];
        const optionalServices =
            brand?.["air:OptionalServices"]?.["air:OptionalService"] || [];

        // Create Benefits array from optional services
        const benefits = optionalServices.map((service) => {
            const label = service.Tag || service?.["common_v52_0:ServiceInfo"]?.["common_v52_0:Description"];
            const value =
                service.Chargeable === "Included in the brand"
                    ? "Included"
                    : service.Chargeable === "Not offered"
                        ? "Not Included"
                        : service.Chargeable === "Available for a charge"
                            ? "Available for Charge"
                            : service.Chargeable || "N/A";

            return { label, value };
        });

        return {
            name: brand?.Name || "Unnamed Fare",
            base: pricing.BasePrice?.replace("INR", "₹") + "/-",
            tax: pricing.Taxes?.replace("INR", "₹") + "/-",
            total: pricing.TotalPrice?.replace("INR", "₹") + "/-",
            benefits,
        };
    });
}

// --------------------------------- //

function BookModel() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("");
    const [fares, setFares] = useState([]);
    const navigate = useNavigate();

    // Dummy: Replace with your actual JSON (API response)
    const apiResponse = {
        pricing: [
            {
                Key: "xXmmEjTqWDKAiKHEDAAAAA==",
                TotalPrice: "INR7281",
                BasePrice: "INR6140",
                Taxes: "INR1141",
                "air:AirPricingInfo": {
                    "air:FareInfo": [
                        {
                            Origin: "DEL",
                            Destination: "AMD",
                            Amount: "INR2551",
                            "air:Brand": {
                                Name: "ECO VALUE",
                                "air:OptionalServices": {
                                    "air:OptionalService": [
                                        {
                                            Type: "Branded Fares",
                                            Tag: "Checked Baggage",
                                            Chargeable: "Included in the brand",
                                        },
                                        {
                                            Type: "Branded Fares",
                                            Tag: "Refund",
                                            Chargeable: "Available for a charge",
                                        },
                                        {
                                            Type: "Branded Fares",
                                            Tag: "Rebooking",
                                            Chargeable: "Available for a charge",
                                        },
                                        {
                                            Type: "PreReservedSeatAssignment",
                                            Tag: "Seat Assignment",
                                            Chargeable: "Included in the brand",
                                        },
                                    ],
                                },
                            },
                        },
                    ],
                },
            },
        ],
    };

    // Parse API response & set fares
    useEffect(() => {
        const parsedFares = parseFareData(apiResponse);
        setFares(parsedFares);
        if (parsedFares.length) {
            setActiveTab(parsedFares[0].name); // default first fare tab
        }
    }, []);

    const currentFare = fares.find((f) => f.name === activeTab);

    return (
        <div className="p-4">
            {/* Book Now Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
                Book Now
            </button>

            {/* Modal */}
            {isOpen && currentFare && (
                <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
                    <div className="bg-white w-[850px] max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b shrink-0">
                            <div className="flex items-center gap-3">
                                <MdFlight className="text-blue-600 w-10 h-10" />
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">
                                        DEL → AMD
                                    </h2>
                                    <p className="text-sm text-gray-500">AI</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-gray-500 hover:text-gray-800 bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Tabs */}
                        <div className="flex gap-3 px-6 py-3 border-b bg-gray-50 shrink-0">
                            {fares.map((fare) => (
                                <button
                                    key={fare.name}
                                    onClick={() => setActiveTab(fare.name)}
                                    className={`px-4 py-2 rounded-lg font-semibold ${activeTab === fare.name
                                            ? "bg-orange-500 text-white"
                                            : "bg-white text-gray-600 border hover:bg-gray-100"
                                        }`}
                                >
                                    {fare.name}
                                </button>
                            ))}
                        </div>

                        {/* Fare Content */}
                        <div className="p-6 overflow-y-auto">
                            <div className="bg-gray-50 rounded-xl shadow p-5">
                                <h3 className="text-lg font-bold text-orange-600 mb-3">
                                    {currentFare.name}
                                </h3>
                                <div className="space-y-2 text-sm text-gray-700">
                                    <div className="flex justify-between">
                                        <span>Base Price</span>
                                        <span>{currentFare.base}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Taxes</span>
                                        <span>{currentFare.tax}</span>
                                    </div>
                                    {currentFare.benefits.map((b, idx) => (
                                        <div
                                            key={idx}
                                            className="flex justify-between text-gray-600"
                                        >
                                            <span>{b.label}</span>
                                            <span className="font-medium">{b.value}</span>
                                        </div>
                                    ))}
                                    <div className="border-t pt-3 text-right font-bold text-orange-600">
                                        Total: {currentFare.total}
                                    </div>
                                </div>
                                <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
                                    Select Fare
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default BookModel;
