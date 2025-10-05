import { NextRequest, NextResponse } from "next/server";

// Mock AI bloom prediction endpoint
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { region, currentNDVI } = body;

    // Mock prediction logic - in real app, use TensorFlow.js or call backend API
    const predictedBloom = {
      region,
      currentNDVI,
      predictedDate: "2024-03-15",
      confidence: 0.85,
      factors: {
        temperature: "Increasing spring temperatures",
        rainfall: "Adequate winter precipitation",
        historical: "Similar to 2022 patterns",
      },
      forecast: [
        { month: "Jan", ndvi: 0.2 },
        { month: "Feb", ndvi: 0.3 },
        { month: "Mar", ndvi: 0.7 },
        { month: "Apr", ndvi: 0.9 },
        { month: "May", ndvi: 0.8 },
      ],
    };

    return NextResponse.json(predictedBloom);
  } catch {
    return NextResponse.json({ error: "Prediction failed" }, { status: 500 });
  }
}
