import { NextRequest, NextResponse } from "next/server";
import { mockVegetationData, mockChartData } from "@/lib/dataUtils";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const regionId = searchParams.get("id");

  if (regionId) {
    // Return data for specific region
    const regionData = {
      id: regionId,
      name: regionId.charAt(0).toUpperCase() + regionId.slice(1),
      vegetationData: mockVegetationData,
      chartData: mockChartData,
      summary: `Detailed vegetation analysis for ${regionId}`,
      stats: {
        averageNDVI: 0.65,
        peakMonth: "April",
        totalArea: "1.2M km²",
        lastUpdated: "2024-01-15",
      },
    };
    return NextResponse.json(regionData);
  } else {
    // Return list of available regions
    const regions = [
      { id: "north-america", name: "North America", center: [-100, 40] },
      { id: "europe", name: "Europe", center: [10, 50] },
      { id: "asia", name: "Asia", center: [100, 30] },
      { id: "africa", name: "Africa", center: [20, 0] },
      { id: "south-america", name: "South America", center: [-60, -15] },
      { id: "australia", name: "Australia", center: [135, -25] },
    ];
    return NextResponse.json(regions);
  }
}
