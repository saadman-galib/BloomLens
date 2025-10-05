import { NextRequest, NextResponse } from "next/server";
import { mockVegetationData, mockChartData } from "@/lib/dataUtils";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  if (type === "vegetation") {
    // In a real app, fetch from NASA API or Google Earth Engine
    return NextResponse.json(mockVegetationData);
  } else if (type === "chart") {
    // Return chart data
    return NextResponse.json(mockChartData);
  } else {
    return NextResponse.json(
      { error: "Invalid type parameter" },
      { status: 400 }
    );
  }
}

// POST endpoint for future data submission or processing
export async function POST() {
  // Placeholder for future implementation
  return NextResponse.json({ message: "POST endpoint not implemented yet" });
}
