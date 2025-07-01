import React, { useState } from "react";
import Map from "../components/maps";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const categories = [
    {
        name: "Sights, Culture + Experience",
        icon: "🎭",
        color: "e74c3c",
        markers: [
            { name: "Bukit Bangkirai", lat: 0.952, lng: 117.299 },
            { name: "Banjarmasin Floating Market", lat: -3.318, lng: 114.602 },
        ],
    },
    {
        name: "Natural Beauty",
        icon: "🌿",
        color: "27ae60",
        markers: [
            { name: "Pantai Temajuk", lat: 2.046, lng: 109.646 },
            { name: "Pulau Kakaban", lat: 1.878, lng: 119.382 },
        ],
    },
    {
        name: "Highlights",
        icon: "⭐",
        color: "f1c40f",
        markers: [
            { name: "Tanjung Puting", lat: -2.85, lng: 111.75 },
            { name: "Pulau Maratua", lat: 2.083, lng: 118.617 },
        ],
    },
];

export default function MapPage() {
    const [mapInstance, setMapInstance] = useState(null);
    const [categoryMarkers, setCategoryMarkers] = useState({});
    const [infoWindow, setInfoWindow] = useState(null);
    const { t } = useTranslation();
    const navigate = useNavigate();

    const handleMapReady = (map, markers, infoWindowRef) => {
        setMapInstance(map);
        setCategoryMarkers(markers);
        setInfoWindow(infoWindowRef);
    };

    const handleSearchInit = () => {
        const input = document.getElementById("autocomplete-input");
        const autocomplete = new window.google.maps.places.Autocomplete(input);
        autocomplete.bindTo("bounds", mapInstance);
        autocomplete.setFields(["place_id", "geometry", "name", "formatted_address"]);

        autocomplete.addListener("place_changed", () => {
            const place = autocomplete.getPlace();
            if (!place.geometry || !place.geometry.location) return;
            mapInstance.panTo(place.geometry.location);
            mapInstance.setZoom(14);
            infoWindow.setContent(`<div><strong>${place.name}</strong><br>${place.formatted_address}</div>`);
            infoWindow.setPosition(place.geometry.location);
            infoWindow.open(mapInstance);
        });
    };

    return (
        <div className="w-full h-screen flex bg-[#FFFFF7] relative">
            {/* ✕ Top-Left Exit Button */}
            <button
                onClick={() => navigate("/")}
                className="absolute top-4 left-4 z-50 text-gray-600 hover:text-red-600 bg-white shadow px-3 py-1 rounded"
                aria-label="Exit Map Page"
            >
                ✕
            </button>

            {/* Sidebar */}
            <div className="w-[300px] p-4 bg-white shadow-lg z-10 h-full">
                {/* Search Bar */}
                <div className="mb-6">
                    <label htmlFor="autocomplete-input" className="block text-sm font-medium mb-1">
                        {t("search")}
                    </label>
                    <input
                        id="autocomplete-input"
                        type="text"
                        placeholder="Search Borneo places..."
                        className="w-full p-2 rounded border shadow"
                        onFocus={handleSearchInit}
                    />
                </div>

                {/* Filter Panel */}
                <div>
                    <h4 className="font-semibold mb-2">
                        {t("filter")} {t("categories")}
                    </h4>
                    {categories.map((cat) => (
                        <div key={cat.name} className="mb-1">
                            <label className="inline-flex items-center">
                                <input
                                    type="checkbox"
                                    onChange={(e) => {
                                        categoryMarkers[cat.name]?.forEach((marker) => {
                                            marker.setMap(e.target.checked ? mapInstance : null);
                                        });
                                    }}
                                    className="mr-2"
                                />
                                {cat.icon} {cat.name}
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Map */}
            <div className="flex-1 h-full">
                <Map categories={categories} onMapReady={handleMapReady} />
            </div>
        </div>
    );
}