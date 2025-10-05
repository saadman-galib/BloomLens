import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { region } = body;

    // Mock AI-generated summary - in real app, call OpenAI or similar
    const summary = `In ${region}, the vegetation index shows a healthy blooming pattern with NDVI values peaking at 0.8 in spring months. This year's data indicates a 5% increase in vegetation density compared to last year, likely due to favorable weather conditions. The region demonstrates strong seasonal variation, with winter dormancy giving way to vigorous spring growth.`;

    return NextResponse.json({ summary });
  } catch {
    return NextResponse.json(
      { error: "Summary generation failed" },
      { status: 500 }
    );
  }
}
