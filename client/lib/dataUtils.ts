// Utility functions for processing NASA vegetation data

export interface VegetationData {
  lat: number;
  lng: number;
  ndvi: number;
  date: string;
}

export interface ChartData {
  year: number;
  ndvi: number;
}

// Mock data for demonstration
export const mockVegetationData: VegetationData[] = [
  { lat: 40.7128, lng: -74.006, ndvi: 0.6, date: "2023-01-01" },
  { lat: 34.0522, lng: -118.2437, ndvi: 0.4, date: "2023-01-01" },
  // Add more mock data as needed
];

// Generate historical NDVI trend data (2010-2024)
export const generateHistoricalChartData = (): ChartData[] => {
  const baseNDVI = 0.55;
  const data: ChartData[] = [];

  for (let year = 2010; year <= 2024; year++) {
    // Add realistic variation with slight declining trend (climate change)
    const yearOffset = (year - 2010) * -0.002; // Slight decline
    const seasonalVariation = Math.sin((year - 2010) * 0.5) * 0.08; // Natural cycles
    const randomNoise = (Math.random() - 0.5) * 0.03;

    const ndvi = Math.max(
      0.3,
      Math.min(0.8, baseNDVI + yearOffset + seasonalVariation + randomNoise)
    );

    data.push({ year, ndvi: parseFloat(ndvi.toFixed(3)) });
  }

  return data;
};

export const mockChartData: ChartData[] = generateHistoricalChartData();

// Function to process NDVI data by year
export const processNDVIData = (data: VegetationData[]): ChartData[] => {
  // Group by year and calculate average NDVI
  const yearlyData: { [key: number]: number[] } = {};

  data.forEach((item) => {
    const year = new Date(item.date).getFullYear();
    if (!yearlyData[year]) {
      yearlyData[year] = [];
    }
    yearlyData[year].push(item.ndvi);
  });

  return Object.keys(yearlyData)
    .map((yearStr) => {
      const year = parseInt(yearStr);
      return {
        year,
        ndvi:
          yearlyData[year].reduce((sum, val) => sum + val, 0) /
          yearlyData[year].length,
      };
    })
    .sort((a, b) => a.year - b.year);
};

// Function to get bloom intensity for a region
export const getBloomIntensity = (
  data: VegetationData[],
  lat: number,
  lng: number
): number => {
  const nearbyData = data.filter(
    (item) => Math.abs(item.lat - lat) < 1 && Math.abs(item.lng - lng) < 1
  );
  return nearbyData.length > 0
    ? nearbyData.reduce((sum, item) => sum + item.ndvi, 0) / nearbyData.length
    : 0;
};
