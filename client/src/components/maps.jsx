import React, { useEffect, useRef, useCallback } from "react";

export default function Map() {
    const mapRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const infoWindowRef = useRef(null);

    const mapCenter = React.useMemo(() => ({ lat: 1.7, lng: 114.3 }), []);
    const borneoBounds = React.useMemo(() => ({
        north: 7.9,
        south: -4.2,
        west: 108.2,
        east: 120.4,
    }), []);

    const getViewportInfo = useCallback(() => {
        if (!mapInstanceRef.current) return null;
        return {
            bounds: mapInstanceRef.current.getBounds(),
            center: mapInstanceRef.current.getCenter(),
        };
    }, []);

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
                    latLngBounds: borneoBounds,
                    strictBounds: true,
                },
                mapTypeControl: true,
                mapTypeId: "styled_map",
            };

            const mapInstance = new window.google.maps.Map(mapRef.current, mapOptions);
            mapInstance.mapTypes.set("styled_map", styledMapType);
            mapInstance.setMapTypeId("styled_map");

            mapInstanceRef.current = mapInstance;
            infoWindowRef.current = new window.google.maps.InfoWindow();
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
    }, [mapCenter, borneoBounds]);

    useEffect(() => {
        const map = mapInstanceRef.current;
        if (!map) return;

        const idleListener = window.google.maps.event.addListener(map, "idle", () => {
            const info = getViewportInfo();
            if (info) {
                console.log("Viewport info:", info);
            }
        });

        return () => {
            window.google.maps.event.removeListener(idleListener);
        };
    }, [getViewportInfo]);

    useEffect(() => {
        const map = mapInstanceRef.current;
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
    }, [borneoBounds]);

    return (
        <div className="w-full h-full relative p-4 overflow-hidden">
            <div ref={mapRef} className="w-full h-full" />
        </div>
    );
}