import { NextResponse } from "next/server";

/**
 * NASA MODIS Vegetation Data API
 *
 * This endpoint fetches vegetation index data (NDVI/EVI) from NASA sources.
 * It tries to use real Earth Engine data first, then falls back to mock data.
 *
 * Query Parameters:
 * - year: Year to fetch data for (default: 2023)
 * - dataset: NDVI or EVI (default: NDVI)
 * - use_mock: Force use of mock data (default: false)
 */

// Earth Engine API URL (Python backend)
const EARTH_ENGINE_API =
  process.env.EARTH_ENGINE_API_URL || "http://localhost:8000";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const year = parseInt(searchParams.get("year") || "2023");
  const dataset = searchParams.get("dataset") || "NDVI";
  const useMock = searchParams.get("use_mock") === "true";

  try {
    let data;
    let source = "Mock Data";
    let isRealData = false;

    // Try to fetch from Earth Engine (unless forced to use mock)
    if (!useMock) {
      try {
        console.log(
          `🌍 Attempting to fetch real NDVI data for ${year} from Earth Engine...`
        );

        const earthEngineUrl = `${EARTH_ENGINE_API}/api/ndvi?year=${year}&sample_points=1000&min_ndvi=0.1`;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        const response = await fetch(earthEngineUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const earthEngineData = await response.json();
          data = earthEngineData; // Already in GeoJSON format
          source = "NASA MODIS (Google Earth Engine)";
          isRealData = true;
          console.log(
            `✅ Successfully fetched ${
              earthEngineData.features?.length || 0
            } real NDVI points`
          );
        } else {
          throw new Error(`Earth Engine API returned ${response.status}`);
        }
      } catch (earthEngineError) {
        console.warn(
          `⚠️  Earth Engine unavailable, falling back to mock data:`,
          earthEngineError instanceof Error
            ? earthEngineError.message
            : "Unknown error"
        );
        data = generateRealisticVegetationData(year, dataset);
        source = "Mock Data (Earth Engine unavailable)";
      }
    } else {
      // Explicitly requested mock data
      console.log(`🧪 Using mock data for ${year} (use_mock=true)`);
      data = generateRealisticVegetationData(year, dataset);
      source = "Mock Data (explicitly requested)";
    }

    return NextResponse.json({
      success: true,
      data,
      metadata: {
        year,
        dataset,
        source, // Dynamic source based on real vs mock data
        isRealData, // Flag to indicate if data is from Earth Engine
        resolution: isRealData ? "250m (MODIS)" : "Simulated",
        updateFrequency: isRealData ? "16-day composite" : "N/A",
        generatedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("NASA API Error:", error);

    // Final fallback: return mock data even if main try block fails
    try {
      const fallbackData = generateRealisticVegetationData(year, dataset);
      return NextResponse.json({
        success: true,
        data: fallbackData,
        metadata: {
          year,
          dataset,
          source: "Mock Data (error fallback)",
          isRealData: false,
          resolution: "Simulated",
          generatedAt: new Date().toISOString(),
        },
      });
    } catch (fallbackError) {
      // If even fallback fails, return error
      console.error("Fallback also failed:", fallbackError);
      return NextResponse.json(
        {
          success: false,
          error: "Failed to fetch vegetation data",
          message: error instanceof Error ? error.message : "Unknown error",
        },
        { status: 500 }
      );
    }
  }
}

// Add this helper to check Earth Engine status
export async function HEAD() {
  try {
    const healthCheck = await fetch(`${EARTH_ENGINE_API}/health`, {
      signal: AbortSignal.timeout(5000),
    });

    if (healthCheck.ok) {
      return new Response(null, {
        status: 200,
        headers: { "X-Earth-Engine-Status": "available" },
      });
    }

    return new Response(null, {
      status: 503,
      headers: { "X-Earth-Engine-Status": "unavailable" },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch vegetation data",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

/**
 * Generate realistic NDVI data based on biome types and seasonality
 * This is a placeholder until real NASA data integration
 */
function generateRealisticVegetationData(year: number, dataset: string) {
  const features = [];

  // Define major biomes with realistic NDVI ranges
  const biomes = [
    // Tropical Rainforests (high, stable NDVI)
    {
      name: "Amazon",
      center: { lat: -5, lng: -60 },
      spread: 15,
      count: 100,
      ndviBase: 0.75,
      ndviVariance: 0.15,
      seasonal: 0.05, // minimal seasonality
    },
    {
      name: "Congo Basin",
      center: { lat: 0, lng: 23 },
      spread: 10,
      count: 80,
      ndviBase: 0.72,
      ndviVariance: 0.15,
      seasonal: 0.05,
    },
    {
      name: "Southeast Asia",
      center: { lat: 2, lng: 115 },
      spread: 12,
      count: 70,
      ndviBase: 0.7,
      ndviVariance: 0.15,
      seasonal: 0.08,
    },

    // Temperate Forests (moderate NDVI, high seasonality)
    {
      name: "North America",
      center: { lat: 45, lng: -95 },
      spread: 20,
      count: 90,
      ndviBase: 0.6,
      ndviVariance: 0.2,
      seasonal: 0.3, // high seasonality
    },
    {
      name: "Europe",
      center: { lat: 50, lng: 15 },
      spread: 15,
      count: 75,
      ndviBase: 0.58,
      ndviVariance: 0.18,
      seasonal: 0.28,
    },
    {
      name: "China/East Asia",
      center: { lat: 35, lng: 110 },
      spread: 18,
      count: 85,
      ndviBase: 0.55,
      ndviVariance: 0.22,
      seasonal: 0.25,
    },

    // Grasslands/Savannas (moderate NDVI, seasonal)
    {
      name: "African Savanna",
      center: { lat: -10, lng: 30 },
      spread: 20,
      count: 80,
      ndviBase: 0.5,
      ndviVariance: 0.25,
      seasonal: 0.35,
    },
    {
      name: "Indian Subcontinent",
      center: { lat: 22, lng: 80 },
      spread: 15,
      count: 70,
      ndviBase: 0.48,
      ndviVariance: 0.25,
      seasonal: 0.4, // monsoon effect
    },
    {
      name: "Australian Outback",
      center: { lat: -25, lng: 135 },
      spread: 25,
      count: 60,
      ndviBase: 0.35,
      ndviVariance: 0.2,
      seasonal: 0.25,
    },

    // Deserts (low NDVI)
    {
      name: "Sahara",
      center: { lat: 23, lng: 10 },
      spread: 20,
      count: 40,
      ndviBase: 0.15,
      ndviVariance: 0.1,
      seasonal: 0.05,
    },
    {
      name: "Arabian Desert",
      center: { lat: 25, lng: 45 },
      spread: 12,
      count: 30,
      ndviBase: 0.12,
      ndviVariance: 0.08,
      seasonal: 0.05,
    },

    // Boreal Forests (moderate NDVI, seasonal)
    {
      name: "Siberia",
      center: { lat: 60, lng: 105 },
      spread: 30,
      count: 70,
      ndviBase: 0.52,
      ndviVariance: 0.18,
      seasonal: 0.35,
    },
    {
      name: "Canada",
      center: { lat: 55, lng: -105 },
      spread: 25,
      count: 65,
      ndviBase: 0.5,
      ndviVariance: 0.18,
      seasonal: 0.35,
    },
  ];

  // Calculate seasonal factor based on year (simulate different months)
  // Assume we're looking at a specific month in the year
  const monthOffset = year % 12; // Simple way to simulate different time periods
  const seasonalFactor = Math.sin((monthOffset / 12) * 2 * Math.PI);

  for (const biome of biomes) {
    for (let i = 0; i < biome.count; i++) {
      // Random position within biome
      const lat = biome.center.lat + (Math.random() - 0.5) * biome.spread;
      const lng = biome.center.lng + (Math.random() - 0.5) * biome.spread * 1.5;

      // Calculate NDVI with base value + variance + seasonal effect
      let ndvi =
        biome.ndviBase +
        (Math.random() - 0.5) * biome.ndviVariance +
        seasonalFactor * biome.seasonal;

      // Clamp NDVI between 0 and 1
      ndvi = Math.max(0, Math.min(1, ndvi));

      // Add year-to-year variation (climate change effect)
      const yearFactor = (year - 2020) * 0.002; // slight decline over time
      ndvi = Math.max(0, ndvi - yearFactor);

      features.push({
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [lng, lat],
        },
        properties: {
          ndvi: parseFloat(ndvi.toFixed(3)),
          biome: biome.name,
          year: year,
          dataset: dataset,
          // Add EVI if requested (typically 0.8-0.9x of NDVI)
          evi:
            dataset === "EVI"
              ? parseFloat((ndvi * 0.85).toFixed(3))
              : undefined,
        },
      });
    }
  }

  return {
    type: "FeatureCollection",
    features,
  };
}
