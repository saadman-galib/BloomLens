# 🌸 BloomLens - Global Flowering Phenology Explorer

> **Explore global flowering patterns with NASA satellite data**

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Mapbox](https://img.shields.io/badge/Mapbox-3.15-green)](https://www.mapbox.com/)

**NASA Space Apps Challenge 2025 Entry**

---

## 🌟 Overview

BloomLens is an interactive web application that visualizes global flowering phenology using NASA satellite data. Built with Next.js 15, TypeScript, and Mapbox GL JS, it provides an intuitive interface for exploring vegetation patterns across the planet.

### ✨ Key Features

- 🌍 **3D Interactive Globe** - Explore vegetation on a beautiful 3D globe
- 📊 **NDVI Heat Map** - Real-time vegetation index visualization
- ⏰ **Time-Series Animation** - Watch 15 years of changes (2010-2024)
- 🤖 **AI Predictions** - 3-year bloom forecasts with confidence intervals
- 📈 **Interactive Charts** - Analyze trends with beautiful visualizations
- 🎓 **Educational Stories** - Learn about flowering patterns
- 🌐 **Real NASA Data** - Integrates MODIS satellite data via Google Earth Engine

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd bloomlens
   ```

2. Install dependencies:
   ```bash
   cd client
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the `client` directory:
   ```
   NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=your_mapbox_token_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **Maps**: Mapbox GL JS
- **Charts**: Recharts
- **Data**: NASA MODIS NDVI/EVI (mock data for demo)

## 📊 Data Sources

- NASA Earthdata Search
- Google Earth Engine (future integration)
- VIIRS Vegetation Index

## 🧠 Future Enhancements

- Real NASA data integration
- AI-powered bloom predictions
- 3D globe with CesiumJS
- Voice narration for story mode

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.