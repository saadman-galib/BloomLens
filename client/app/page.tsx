"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Leaf,
  Map,
  TrendingUp,
  Eye,
  Sparkles,
  Globe2,
  Clock,
  Database,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-8">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">
                Earth's Blooming Pulse
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              BloomLens
            </h1>

            <p className="text-xl md:text-2xl mb-4 text-green-100 font-light">
              The Planet&apos;s Blooming Pulse
            </p>

            <p className="text-lg md:text-xl mb-12 text-green-200 max-w-2xl mx-auto">
              Witness Earth&apos;s vegetation come alive through NASA&apos;s
              eyes. Explore global bloom patterns, predict future growth, and
              discover the stories hidden in our planet&apos;s green heartbeat.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/explore"
                className="group inline-flex items-center justify-center gap-2 bg-white text-green-900 px-8 py-4 rounded-xl font-semibold hover:bg-green-50 transition-all shadow-xl hover:shadow-2xl"
              >
                <Globe2 className="w-5 h-5" />
                Explore the Map
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
              <a
                href="/stories"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all border border-white/20"
              >
                <Eye className="w-5 h-5" />
                View Stories
              </a>
            </div>
          </div>
        </div>

        {/* Decorative bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powered by NASA Earth Observations
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Transform complex satellite data into actionable insights for
              conservation, agriculture, and climate research.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group p-6 rounded-2xl border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Map className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Interactive Maps
              </h3>
              <p className="text-gray-600">
                Navigate through time and space with real-time NDVI/EVI data
                visualization from MODIS and VIIRS satellites.
              </p>
            </div>

            <div className="group p-6 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                AI Predictions
              </h3>
              <p className="text-gray-600">
                Forecast bloom patterns and vegetation changes using machine
                learning trained on decades of NASA data.
              </p>
            </div>

            <div className="group p-6 rounded-2xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Clock className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Time Travel
              </h3>
              <p className="text-gray-600">
                Explore historical bloom data from 2000 onwards and watch
                seasonal changes unfold across the globe.
              </p>
            </div>

            <div className="group p-6 rounded-2xl border border-gray-200 hover:border-amber-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Leaf className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Regional Insights
              </h3>
              <p className="text-gray-600">
                Deep-dive into specific regions with detailed vegetation trends,
                climate correlations, and ecological impact analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Data Sources Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-4">
              <Database className="w-4 h-4" />
              <span className="text-sm font-medium">Trusted Data Sources</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Built on NASA&apos;s Eyes in Space
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🛰️</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    MODIS Vegetation Indices
                  </h3>
                  <p className="text-gray-600 mb-3">
                    Global vegetation monitoring at 250-500m resolution, updated
                    every 1-2 days since 2000.
                  </p>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                      NDVI - Normalized Difference Vegetation Index
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                      EVI - Enhanced Vegetation Index
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                      LAI - Leaf Area Index
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🌍</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Landsat & VIIRS Data
                  </h3>
                  <p className="text-gray-600 mb-3">
                    High-resolution multispectral imagery and nighttime
                    observations for comprehensive Earth monitoring.
                  </p>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                      50+ years of Landsat archive data
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                      Day/night band observations
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                      375m spatial resolution
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Explore Earth&apos;s Green Pulse?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join researchers, educators, and nature enthusiasts in understanding
            our planet&apos;s vital signs through the power of satellite data.
          </p>
          <a
            href="/explore"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl"
          >
            <Globe2 className="w-5 h-5" />
            Start Exploring Now
            <span>→</span>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
