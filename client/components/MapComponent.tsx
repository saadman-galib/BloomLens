"use client";

import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";

interface MapComponentProps {
  selectedDataset?: string;
  selectedTime?: number;
}

// Cache for preloaded data
const dataCache = new Map<string, GeoJSON.FeatureCollection>();

const MapComponent = ({
  selectedDataset = "NDVI",
  selectedTime = 2023,
}: MapComponentProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (map.current) return; // initialize map only once

    // Use environment variable or fallback
    mapboxgl.accessToken =
      process.env.NEXT_PUBLIC_MAPBOX_TOKEN ||
      "pk.eyJ1IjoiYmxvb21sZW5zIiwiYSI6ImNscXh5ejB4eTBjZXoyanBjY3ZpZnRlOXAifQ.demo_token";

    map.current = new mapboxgl.Map({
      container: mapContainer.current!,
      style: "mapbox://styles/mapbox/satellite-streets-v12", // Satellite view for vegetation
      center: [20, 20], // Centered on Africa/Europe
      zoom: 2,
      projection: { name: "globe" }, // 3D globe effect
    });

    // Add navigation control (zoom buttons)
    map.current.addControl(new mapboxgl.NavigationControl(), "top-right");

    // Add fullscreen control
    map.current.addControl(new mapboxgl.FullscreenControl(), "top-right");

    // Wait for map to load
    map.current.on("load", () => {
      setMapLoaded(true);

      // Add atmosphere effect for globe
      if (map.current) {
        map.current.setFog({
          color: "rgb(186, 210, 235)",
          "high-color": "rgb(36, 92, 223)",
          "horizon-blend": 0.02,
          "space-color": "rgb(11, 11, 25)",
          "star-intensity": 0.6,
        });
      }
    });

    // Add click handler for location info
    map.current.on("click", (e) => {
      const { lng, lat } = e.lngLat;

      // Query features at click point
      const features = map.current!.queryRenderedFeatures(e.point, {
        layers: ["vegetation-heatmap"],
      });

      let popupContent = `
        <div class="p-2">
          <p class="font-semibold text-sm mb-1">Location</p>
          <p class="text-xs text-gray-600">Lat: ${lat.toFixed(4)}</p>
          <p class="text-xs text-gray-600">Lng: ${lng.toFixed(4)}</p>
      `;

      if (features && features.length > 0) {
        const feature = features[0];
        const props = feature.properties;
        popupContent += `
          <hr class="my-2 border-gray-200" />
          <p class="text-xs text-green-700 font-semibold">NDVI: ${
            props?.ndvi || "N/A"
          }</p>
          <p class="text-xs text-gray-600">Biome: ${
            props?.biome || "Unknown"
          }</p>
          <p class="text-xs text-gray-600">Year: ${
            props?.year || selectedTime
          }</p>
        `;
      } else {
        popupContent += `
          <p class="text-xs text-gray-500 mt-2">No data at this location</p>
        `;
      }

      popupContent += `</div>`;

      new mapboxgl.Popup()
        .setLngLat([lng, lat])
        .setHTML(popupContent)
        .addTo(map.current!);
    });

    // Cleanup
    return () => {
      map.current?.remove();
    };
  }, [selectedTime]);

  // Add NDVI overlay layer when map is loaded
  useEffect(() => {
    if (!mapLoaded || !map.current) return;

    // Fetch data from NASA API with caching
    async function loadVegetationData() {
      const cacheKey = `${selectedTime}-${selectedDataset}`;

      try {
        setIsLoading(true);
        let vegetationData: GeoJSON.FeatureCollection;

        // Check cache first
        if (dataCache.has(cacheKey)) {
          vegetationData = dataCache.get(cacheKey)!;
          console.log(
            `Loaded ${vegetationData.features.length} vegetation points from cache for ${selectedTime}`
          );
        } else {
          // Fetch from API
          const response = await fetch(
            `/api/nasa/vegetation?year=${selectedTime}&dataset=${selectedDataset}`
          );
          const result = await response.json();

          if (!result.success) {
            console.error("Failed to fetch vegetation data:", result.error);
            setIsLoading(false);
            return;
          }

          vegetationData = result.data;

          // Cache the result
          dataCache.set(cacheKey, vegetationData);
          console.log(
            `Loaded ${vegetationData.features.length} vegetation points for ${selectedTime}`
          );
        }

        // Remove existing layer if present
        if (map.current!.getLayer("vegetation-heatmap")) {
          map.current!.removeLayer("vegetation-heatmap");
        }
        if (map.current!.getSource("vegetation")) {
          map.current!.removeSource("vegetation");
        }

        // Add source
        map.current!.addSource("vegetation", {
          type: "geojson",
          data: vegetationData,
        });

        // Add heatmap layer
        map.current!.addLayer({
          id: "vegetation-heatmap",
          type: "heatmap",
          source: "vegetation",
          paint: {
            // Increase weight as NDVI increases
            "heatmap-weight": ["get", "ndvi"],
            // Increase intensity as zoom level increases
            "heatmap-intensity": [
              "interpolate",
              ["linear"],
              ["zoom"],
              0,
              1,
              9,
              3,
            ],
            // Color ramp for heatmap (red → yellow → green)
            "heatmap-color": [
              "interpolate",
              ["linear"],
              ["heatmap-density"],
              0,
              "rgba(33,102,172,0)",
              0.2,
              "rgb(178,24,43)",
              0.4,
              "rgb(214,96,77)",
              0.6,
              "rgb(244,165,130)",
              0.8,
              "rgb(253,219,199)",
              0.9,
              "rgb(209,229,240)",
              1,
              "rgb(103,169,207)",
            ],
            // Radius of each point
            "heatmap-radius": [
              "interpolate",
              ["linear"],
              ["zoom"],
              0,
              2,
              9,
              20,
            ],
            // Fade out at higher zoom levels
            "heatmap-opacity": [
              "interpolate",
              ["linear"],
              ["zoom"],
              7,
              1,
              9,
              0,
            ],
          },
        });

        setIsLoading(false);

        // Preload adjacent years in background for smoother animation
        preloadAdjacentYears(selectedTime, selectedDataset);
      } catch (error) {
        console.error("Error loading vegetation data:", error);
        setIsLoading(false);
      }
    }

    loadVegetationData();
  }, [mapLoaded, selectedDataset, selectedTime]);

  // Preload adjacent years for smooth playback
  const preloadAdjacentYears = async (currentYear: number, dataset: string) => {
    const yearsToPreload = [currentYear - 1, currentYear + 1];

    for (const year of yearsToPreload) {
      if (year < 2010 || year > 2024) continue;

      const cacheKey = `${year}-${dataset}`;
      if (dataCache.has(cacheKey)) continue; // Already cached

      try {
        const response = await fetch(
          `/api/nasa/vegetation?year=${year}&dataset=${dataset}`
        );
        const result = await response.json();

        if (result.success) {
          dataCache.set(cacheKey, result.data);
          console.log(`Preloaded data for year ${year}`);
        }
      } catch (error) {
        console.error(`Failed to preload year ${year}:`, error);
      }
    }
  };

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="w-full h-full" />

      {/* Loading indicator */}
      {isLoading && (
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg border border-gray-200 flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm text-gray-700">
            Loading {selectedTime} data...
          </span>
        </div>
      )}

      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading map...</p>
          </div>
        </div>
      )}

      {/* Info overlay */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-sm text-xs">
        <p className="font-semibold text-gray-900">
          Dataset: {selectedDataset}
        </p>
        <p className="text-gray-600">Year: {selectedTime}</p>
      </div>
    </div>
  );
};

export default MapComponent;
