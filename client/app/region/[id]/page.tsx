"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import ChartComponent from "@/components/ChartComponent";
import InsightsPanel from "@/components/InsightsPanel";
import {
  mockChartData,
  getBloomIntensity,
  mockVegetationData,
} from "@/lib/dataUtils";

export default function RegionPage() {
  const params = useParams();
  const regionId = params.id as string;

  const bloomIntensity = getBloomIntensity(
    mockVegetationData,
    40.7128,
    -74.006
  );

  // Mock region data - in real app, fetch based on regionId
  const regionData = {
    name: regionId.charAt(0).toUpperCase() + regionId.slice(1),
    summary: `This region shows moderate blooming activity. The vegetation index peaks in spring months with an average NDVI of ${bloomIntensity.toFixed(
      2
    )}. Climate factors like temperature and rainfall significantly influence the blooming patterns.`,
    predictedBloom: "March 15-25, 2024",
    currentNDVI: bloomIntensity,
    peakMonth: "April",
    shift: "+5 days earlier than last year",
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-xl font-bold text-gray-900">
                🌍 BloomLens
              </Link>
              <div className="hidden md:flex space-x-4">
                <Link href="/" className="text-gray-600 hover:text-gray-900">
                  Home
                </Link>
                <Link
                  href="/explore"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Explore
                </Link>
                <Link
                  href="/stories"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Stories
                </Link>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-gray-900"
                >
                  About
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            {regionData.name}
          </h1>
          <p className="text-gray-600 mt-2">Vegetation and blooming analysis</p>
        </div>

        {/* Overview Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Overview</h2>
          <p className="text-gray-700 mb-4">{regionData.summary}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {regionData.currentNDVI.toFixed(2)}
              </div>
              <div className="text-sm text-gray-600">Current NDVI</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {regionData.peakMonth}
              </div>
              <div className="text-sm text-gray-600">Peak Bloom Month</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {regionData.predictedBloom}
              </div>
              <div className="text-sm text-gray-600">Predicted Next Bloom</div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ChartComponent data={mockChartData} />
          <InsightsPanel
            region={regionData.name}
            bloomIntensity={bloomIntensity}
            rainfall={120}
            temperature={22}
          />
        </div>

        {/* Map Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Vegetation Map</h2>
          <div className="h-64 bg-gray-200 rounded flex items-center justify-center">
            <p className="text-gray-500">
              Interactive map for {regionData.name} - Coming Soon
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Link
            href="/explore"
            className="bg-gray-600 text-white py-2 px-4 rounded hover:bg-gray-700"
          >
            Back to Map
          </Link>
          <Link
            href="/stories"
            className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
          >
            View Bloom Stories
          </Link>
        </div>
      </div>
    </div>
  );
}
