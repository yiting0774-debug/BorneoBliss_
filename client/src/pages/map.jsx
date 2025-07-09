import React, { useState, useEffect } from "react";
import Map from "../components/maps";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import data from "../data";

const allTours = [
  ...data.en.adventures,
  ...data.en.culture,
  ...data.en.nature,
].map(tour => ({
  name: tour.name,
  location: tour.location,
}));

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

        const datalistId = "tour-autocomplete-list";
        if (!document.getElementById(datalistId)) {
            const dataList = document.createElement("datalist");
            dataList.id = datalistId;
            allTours.forEach(tour => {
                const option = document.createElement("option");
                option.value = `${tour.name} - ${tour.location}`;
                dataList.appendChild(option);
            });
            document.body.appendChild(dataList);
            input.setAttribute("list", datalistId);
        }

        input.addEventListener("change", async () => {
            const selectedText = input.value;
            const selectedTour = allTours.find(t =>
                selectedText.includes(t.name)
            );

            if (!selectedTour) return;

            const geocoder = new window.google.maps.Geocoder();
            geocoder.geocode({ address: selectedTour.location }, (results, status) => {
                if (status === "OK" && results[0]) {
                    const loc = results[0].geometry.location;

                    // Pan and zoom to the location
                    mapInstance.panTo(loc);
                    mapInstance.setZoom(14);

                    // Clear any existing temporary marker
                    if (window.searchMarker) {
                        window.searchMarker.setMap(null);
                    }

                    // Create and store a new marker
                    const marker = new window.google.maps.Marker({
                        position: loc,
                        map: mapInstance,
                        title: selectedTour.name,
                        animation: window.google.maps.Animation.DROP,
                    });
                    window.searchMarker = marker;

                    // Open info window
                    infoWindow.setContent(
                        `<div><strong>${selectedTour.name}</strong><br>${selectedTour.location}</div>`
                    );
                    infoWindow.setPosition(loc);
                    infoWindow.open(mapInstance, marker);
                } else {
                    alert("Location not found on map.");
                }
            });
        });
    };

    useEffect(() => {
        return () => {
            if (window.searchMarker) {
                window.searchMarker.setMap(null);
                window.searchMarker = null;
            }
        };
    }, []);

    return (
        <div className="w-full h-screen flex bg-[#FFFFF7] relative">
            {/* Sidebar */}
            <div className="w-[300px] p-4 bg-[var(--color-quaternary-medium)] shadow-lg z-10 h-full flex flex-col">
                <div className="flex justify-items-start mb-4">
                    <button
                        onClick={() => navigate("/")}
                        className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent)] bg-[var(--color-tertiary)] hover:bg-[var(--color-secondary)] px-2 py-1 rounded-full"
                        aria-label="Exit Map Page"
                    >
                        ✕
                    </button>
                </div>

                {/* Search Bar */}
                <div className="mb-6">
                    <label htmlFor="autocomplete-input" className="block text-sm font-medium mb-1">
                        {t("search")}
                    </label>
                    <input
                        id="autocomplete-input"
                        type="text"
                        placeholder="Search Borneo places..."
                        className="w-full p-2 rounded border shadow bg-white"
                        onFocus={handleSearchInit}
                    />
                </div>

                {/* Filter Panel */}
                <div>
                    <h4 className="font-semibold mb-2">
                        {t("filter")}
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