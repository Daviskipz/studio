"use client";

import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import { useEffect, useState } from "react";
import { mockTruck, mockUser } from "@/lib/data";
import { Truck, Home } from "lucide-react";

export function MapComponent() {
  const [truckPosition, setTruckPosition] = useState(mockTruck.location);

  const userPosition = { lat: 34.0522, lng: -118.2437 };

  useEffect(() => {
    // Simulate truck movement
    const interval = setInterval(() => {
      setTruckPosition((prev) => ({
        lat: prev.lat + 0.0001,
        lng: prev.lng + 0.0001,
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    return (
      <div className="flex items-center justify-center h-full bg-muted rounded-lg">
        <p className="text-muted-foreground">
          Google Maps API Key is not configured.
        </p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
      <Map
        mapId="ecotrack-map"
        style={{ width: "100%", height: "100%", borderRadius: "inherit" }}
        defaultCenter={userPosition}
        defaultZoom={14}
        gestureHandling={"greedy"}
        disableDefaultUI={true}
      >
        <AdvancedMarker position={userPosition}>
           <Home className="h-8 w-8 text-primary" />
        </AdvancedMarker>
        <AdvancedMarker position={truckPosition}>
          <div className="bg-primary text-primary-foreground p-2 rounded-full shadow-lg">
            <Truck className="h-6 w-6" />
          </div>
        </AdvancedMarker>
      </Map>
    </APIProvider>
  );
}
