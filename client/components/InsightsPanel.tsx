"use client";

interface InsightsPanelProps {
  region: string;
  bloomIntensity: number;
  rainfall: number;
  temperature: number;
}

const InsightsPanel = ({
  region,
  bloomIntensity,
  rainfall,
  temperature,
}: InsightsPanelProps) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">
        Regional Insights: {region}
      </h3>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span>Bloom Intensity:</span>
          <span className="font-medium">{bloomIntensity.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Average Rainfall:</span>
          <span className="font-medium">{rainfall} mm</span>
        </div>
        <div className="flex justify-between">
          <span>Average Temperature:</span>
          <span className="font-medium">{temperature}°C</span>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-sm text-gray-600">
          This region shows moderate blooming activity. Factors like rainfall
          and temperature influence vegetation growth.
        </p>
      </div>
    </div>
  );
};

export default InsightsPanel;
