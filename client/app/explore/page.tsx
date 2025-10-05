"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MapComponent from "@/components/MapComponent";
import TimeSlider from "@/components/TimeSlider";
import ChartComponent from "@/components/ChartComponent";
import InsightsPanel from "@/components/InsightsPanel";
import StoryMode from "@/components/StoryMode";
import {
  mockChartData,
  getBloomIntensity,
  mockVegetationData,
} from "@/lib/dataUtils";
import {
  predictFutureNDVI,
  getPredictionInsights,
  type PredictionResult,
} from "@/utils/predictions";
import { Layers, Sparkles, Loader2, X } from "lucide-react";

export default function ExplorePage() {
  const [selectedTime, setSelectedTime] = useState(2023);
  const [storyMode, setStoryMode] = useState(false);
  const [selectedDataset, setSelectedDataset] = useState("NDVI");
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [showPredictions, setShowPredictions] = useState(false);
  const [isGeneratingPredictions, setIsGeneratingPredictions] = useState(false);
  const [predictionError, setPredictionError] = useState<string | null>(null);

  const handleTimeChange = (time: number) => {
    setSelectedTime(time);
  };

  const handleStoryToggle = (enabled: boolean) => {
    setStoryMode(enabled);
  };

  const handleDatasetChange = (dataset: string) => {
    setSelectedDataset(dataset);
  };

  const handleGeneratePredictions = () => {
    setIsGeneratingPredictions(true);
    setPredictionError(null);

    try {
      // Generate 3-year predictions
      const newPredictions = predictFutureNDVI(mockChartData, 3);
      setPredictions(newPredictions);
      setShowPredictions(true);

      // Simulate a brief loading state for better UX
      setTimeout(() => {
        setIsGeneratingPredictions(false);
      }, 500);
    } catch (error) {
      setPredictionError(
        error instanceof Error
          ? error.message
          : "Failed to generate predictions"
      );
      setIsGeneratingPredictions(false);
    }
  };

  const handleClearPredictions = () => {
    setPredictions([]);
    setShowPredictions(false);
    setPredictionError(null);
  };

  const bloomIntensity = getBloomIntensity(
    mockVegetationData,
    40.7128,
    -74.006
  );

  // Get prediction insights if available
  const insights =
    predictions.length > 0 ? getPredictionInsights(predictions) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage="explore" />

      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* Dataset Selector */}
            <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-4 h-4 text-green-600" />
                <label
                  htmlFor="dataset-select"
                  className="text-sm font-semibold text-gray-900"
                >
                  Dataset Layer
                </label>
              </div>
              <select
                id="dataset-select"
                value={selectedDataset}
                onChange={(e) => handleDatasetChange(e.target.value)}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="NDVI">NDVI (Vegetation Index)</option>
                <option value="EVI">EVI (Enhanced Vegetation Index)</option>
                <option value="Landcover">Land Cover Classification</option>
              </select>
            </div>

            <TimeSlider onTimeChange={handleTimeChange} />
            <ChartComponent
              data={mockChartData}
              selectedYear={selectedTime}
              predictions={predictions}
              showPredictions={showPredictions}
            />
            <InsightsPanel
              region="Selected Region"
              bloomIntensity={bloomIntensity}
              rainfall={120}
              temperature={22}
            />
            <StoryMode onToggle={handleStoryToggle} />

            {/* Predict Bloom Section */}
            <div className="p-5 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
              {!showPredictions ? (
                <>
                  <button
                    onClick={handleGeneratePredictions}
                    disabled={isGeneratingPredictions}
                    className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGeneratingPredictions ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Predict Future Blooms
                      </>
                    )}
                  </button>
                  <p className="text-xs text-gray-600 mt-2 text-center">
                    AI-powered 3-year forecast
                  </p>
                  {predictionError && (
                    <p className="text-xs text-red-600 mt-2 text-center">
                      {predictionError}
                    </p>
                  )}
                </>
              ) : (
                <>
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-800 text-sm">
                        <Sparkles className="w-4 h-4 inline mr-1 text-purple-600" />
                        AI Predictions
                      </h3>
                      <button
                        onClick={handleClearPredictions}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    {insights && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-purple-700">
                          {insights.summary}
                        </p>
                        <div className="space-y-1">
                          {insights.details.map((detail, index) => (
                            <p key={index} className="text-xs text-gray-600">
                              • {detail}
                            </p>
                          ))}
                        </div>
                        <div className="mt-3 p-2 bg-purple-100 rounded-lg">
                          <p className="text-xs text-gray-700">
                            {insights.recommendation}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={handleClearPredictions}
                    className="w-full bg-white text-purple-600 py-2 px-4 rounded-lg hover:bg-purple-50 transition-colors font-medium text-sm border border-purple-200"
                  >
                    Clear Predictions
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Main Map Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-[600px] lg:h-[700px] relative overflow-hidden">
              <MapComponent
                selectedDataset={selectedDataset}
                selectedTime={selectedTime}
              />

              {storyMode && (
                <div className="absolute top-6 left-6 bg-gray-900/90 backdrop-blur-sm text-white p-5 rounded-xl max-w-md">
                  <h3 className="text-lg font-semibold mb-2">
                    Bloom Story of {selectedTime}
                  </h3>
                  <p className="text-sm text-gray-300">
                    Interactive narrative mode active...
                  </p>
                </div>
              )}

              {/* Legend */}
              <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-gray-200">
                <h4 className="text-sm font-semibold mb-3 text-gray-900">
                  NDVI Intensity
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-3 bg-gradient-to-r from-red-500 to-yellow-500 rounded"></div>
                    <span className="text-xs text-gray-600">
                      Low Vegetation
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-3 bg-gradient-to-r from-yellow-500 to-green-500 rounded"></div>
                    <span className="text-xs text-gray-600">
                      Medium Vegetation
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded"></div>
                    <span className="text-xs text-gray-600">
                      High Vegetation
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
