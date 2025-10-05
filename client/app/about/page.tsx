import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Satellite, Target, Users, Rocket, ExternalLink } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage="about" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full mb-6">
            <Rocket className="w-4 h-4" />
            <span className="text-sm font-medium">
                Launching Soon
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About BloomLens
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transforming NASA satellite data into beautiful, interactive stories
            of Earth&apos;s blooming life.
          </p>
        </div>

        {/* Mission */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              BloomLens bridges the gap between complex scientific data and
              public understanding. We use NASA&apos;s Earth observation
              satellites to create interactive visualizations that show how our
              planet blooms, breathes, and changes with the seasons. Our goal is
              to make environmental science accessible, engaging, and actionable
              for everyone—from students to researchers to policymakers.
            </p>
          </div>
        </section>

        {/* Data Sources */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            NASA Data Sources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Satellite className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  MODIS (Terra & Aqua)
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                Moderate Resolution Imaging Spectroradiometer provides daily
                global vegetation data including NDVI and EVI indices at
                250-500m resolution.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  Daily global coverage since 2000
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  16-day composite products
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Satellite className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  VIIRS & Landsat
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                High-resolution multispectral imagery for detailed bloom
                detection and historical analysis spanning over 50 years.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                  375m VIIRS spatial resolution
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                  50+ years Landsat archive
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 text-center">
            <a
              href="https://earthdata.nasa.gov/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium"
            >
              Learn more about NASA Earthdata
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Technology Stack
          </h2>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-900 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">⚛️</span>
                </div>
                <div className="font-semibold text-gray-900">Next.js 15</div>
                <div className="text-sm text-gray-600">React Framework</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🎨</span>
                </div>
                <div className="font-semibold text-gray-900">Tailwind CSS</div>
                <div className="text-sm text-gray-600">Styling</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🗺️</span>
                </div>
                <div className="font-semibold text-gray-900">Mapbox GL</div>
                <div className="text-sm text-gray-600">Interactive Maps</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📊</span>
                </div>
                <div className="font-semibold text-gray-900">Recharts</div>
                <div className="text-sm text-gray-600">Data Viz</div>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Team</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              BloomLens was created for the NASA Space Apps Challenge 2025 to
              demonstrate the power of combining open scientific data with
              modern web technologies. Built with passion for environmental
              science, data visualization, and making complex information
              accessible to everyone.
            </p>
          </div>
        </section>

        {/* Credits */}
        <section className="text-center bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Credits & Acknowledgments
          </h2>
          <div className="space-y-3 text-gray-600">
            <p>NASA Earth Science Division for satellite data and imagery</p>
            <p>Google Earth Engine for data processing capabilities</p>
            <p>Open source community for amazing tools and libraries</p>
            <p>Space Apps Challenge organizers and mentors</p>
          </div>
        </section>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/explore"
              className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl"
            >
              Start Exploring
            </a>
            <a
              href="/stories"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-xl font-semibold border border-gray-300 transition-all"
            >
              View Stories
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
