import React, { useEffect, useRef, useState, useCallback } from "react";

export default function Map() {
    const categories = React.useMemo(() => ([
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
    ]), []);

    const [categoryMarkers, setCategoryMarkers] = useState({});
    const mapRef = useRef(null);
    const [map, setMap] = useState(null);
    const infoWindowRef = useRef(null);
    const mapCenter = React.useMemo(() => ({ lat: 1.7, lng: 114.3 }), []);

    const borneoBounds = React.useMemo(() => ({
        north: 7.9,
        south: -4.2,
        west: 108.2,
        east: 120.4,
    }), []);

    const getViewportInfo = useCallback(() => {
        if (!map) return null;
        return {
            bounds: map.getBounds(),
            center: map.getCenter(),
        };
    }, [map]);

    useEffect(() => {
        const initMap = () => {
            const styledMapType = new window.google.maps.StyledMapType(
                [
                    {
                        featureType: "landscape",
                        elementType: "geometry",
                        stylers: [{ color: "#e6b37a" }],
                    },
                    {
                        featureType: "water",
                        elementType: "geometry.fill",
                        stylers: [{ color: "#a1d5e0" }],
                    },
                    {
                        featureType: "poi",
                        elementType: "labels",
                        stylers: [{ visibility: "off" }],
                    },
                    {
                        featureType: "road",
                        elementType: "geometry",
                        stylers: [{ color: "#f7f1df" }],
                    },
                    {
                        featureType: "administrative",
                        elementType: "geometry",
                        stylers: [{ visibility: "simplified" }, { color: "#000000" }],
                    },
                ],
                { name: "Borneo Theme" }
            );

            const mapOptions = {
                center: mapCenter,
                zoom: 5.2,
                restriction: {
                    latLngBounds: {
                        north: borneoBounds.north,
                        south: borneoBounds.south,
                        east: borneoBounds.east,
                        west: borneoBounds.west,
                    },
                    strictBounds: true,
                },
                mapTypeControl: true,
                mapTypeId: "styled_map",
            };

            const mapInstance = new window.google.maps.Map(mapRef.current, mapOptions);
            mapInstance.mapTypes.set("styled_map", styledMapType);
            mapInstance.setMapTypeId("styled_map");

            setMap(mapInstance);
            infoWindowRef.current = new window.google.maps.InfoWindow();

            // Add category markers
            const newCategoryMarkers = {};
            categories.forEach((cat) => {
                newCategoryMarkers[cat.name] = [];

                cat.markers.forEach(({ name, lat, lng }) => {
                    const marker = new window.google.maps.Marker({
                        position: { lat, lng },
                        map: mapInstance,
                        title: name,
                        icon: {
                            url: `https://chart.googleapis.com/chart?chst=d_map_pin_letter&chld=%E2%80%A2|${cat.color}`,
                            scaledSize: new window.google.maps.Size(30, 30),
                        },
                    });
                    marker.addListener("click", () => {
                        infoWindowRef.current.setContent(`<strong>${cat.icon} ${name}</strong>`);
                        infoWindowRef.current.open(mapInstance, marker);
                    });

                    newCategoryMarkers[cat.name].push(marker);
                });
            });

            setCategoryMarkers(newCategoryMarkers);
        };

        if (!window.google) {
            const script = document.createElement("script");
            script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyBvZgbK1Gwh5lrbEkvtiDCdjHOYRgYR-kg&libraries=places`;
            script.async = true;
            script.onload = initMap;
            document.head.appendChild(script);
        } else {
            initMap();
        }
    }, [mapCenter, borneoBounds, categories]);

    useEffect(() => {
        if (!map) return;
        const idleListener = window.google.maps.event.addListener(map, "idle", () => {
            const info = getViewportInfo();
            if (info) {
                console.log("Viewport info:", info);
            }
        });
        return () => window.google.maps.event.removeListener(idleListener);
    }, [map, getViewportInfo]);

    useEffect(() => {
        if (!map) return;

        const input = document.getElementById("autocomplete-input");
        const autocompleteInstance = new window.google.maps.places.Autocomplete(input);
        autocompleteInstance.bindTo("bounds", map);
        autocompleteInstance.setFields(["place_id", "geometry", "name", "formatted_address"]);

        autocompleteInstance.addListener("place_changed", () => {
            const place = autocompleteInstance.getPlace();
            if (!place.geometry || !place.geometry.location) return;

            map.panTo(place.geometry.location);
            map.setZoom(14);

            infoWindowRef.current.setContent(`<div><strong>${place.name}</strong><br>${place.formatted_address}</div>`);
            infoWindowRef.current.setPosition(place.geometry.location);
            infoWindowRef.current.open(map);
        });

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const pos = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    };
                    if (
                        pos.lat < borneoBounds.north &&
                        pos.lat > borneoBounds.south &&
                        pos.lng < borneoBounds.east &&
                        pos.lng > borneoBounds.west
                    ) {
                        map.setCenter(pos);
                        map.setZoom(12);
                        infoWindowRef.current.setContent("You are here.");
                        infoWindowRef.current.setPosition(pos);
                        infoWindowRef.current.open(map);
                    }
                },
                () => console.warn("Geolocation failed")
            );
        }
    }, [map, categories, borneoBounds]);

    return (
        <div className="w-full h-screen relative p-4 overflow-hidden">
            <div className="absolute top-4 left-4 z-10 bg-white p-4 rounded shadow-md max-w-xs">
                <form className="mb-4">
                    <label htmlFor="autocomplete-input" className="block text-sm font-medium text-gray-700 mb-1">
                        Address
                    </label>
                </form>

                <div>
                    <h4 className="font-semibold mb-2">Filter Categories</h4>
                    {categories.map((cat) => (
                        <div key={cat.name} className="mb-1">
                            <label className="inline-flex items-center">
                                <input
                                    type="checkbox"
                                    onChange={(e) => {
                                        categoryMarkers[cat.name]?.forEach((marker) => {
                                            marker.setMap(e.target.checked ? map : null);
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

            <input
                id="autocomplete-input"
                type="text"
                placeholder="Search Borneo places..."
                className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10 p-2 rounded border shadow bg-white"
            />

            <div ref={mapRef} className="w-full h-full" />
        </div>
    );
}