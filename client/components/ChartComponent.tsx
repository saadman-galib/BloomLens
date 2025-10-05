"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { TrendingUp, TrendingDown, Sparkles } from "lucide-react";
import type { PredictionResult } from "@/utils/predictions";

interface ChartComponentProps {
  data: { year: number; ndvi: number }[];
  selectedYear: number;
  predictions?: PredictionResult[];
  showPredictions?: boolean;
}

export default function ChartComponent({
  data,
  selectedYear,
  predictions = [],
  showPredictions = false,
}: ChartComponentProps) {
  // Combine historical and prediction data for display
  const combinedData =
    showPredictions && predictions.length > 0
      ? [
          ...data,
          ...predictions.map((p) => ({
            year: p.year,
            ndvi: p.predicted_ndvi,
            isPrediction: true,
            lower_bound: p.lower_bound,
            upper_bound: p.upper_bound,
            confidence: p.confidence,
          })),
        ]
      : data;

  // Calculate simple trend
  const firstValue = data[0]?.ndvi || 0;
  const lastValue = data[data.length - 1]?.ndvi || 0;
  const trendUp = lastValue > firstValue;
  const changePercent = (((lastValue - firstValue) / firstValue) * 100).toFixed(
    1
  );

  // Calculate some statistics
  const avgNDVI = (
    data.reduce((sum, d) => sum + d.ndvi, 0) / data.length
  ).toFixed(3);
  const maxNDVI = Math.max(...data.map((d) => d.ndvi)).toFixed(3);
  const minNDVI = Math.min(...data.map((d) => d.ndvi)).toFixed(3);

  // Custom tooltip for predictions
  const CustomTooltip = ({
    active,
    payload,
  }: {
    active?: boolean;
    payload?: Array<{
      payload: {
        year: number;
        ndvi?: number;
        isPrediction?: boolean;
        lower_bound?: number;
        upper_bound?: number;
        confidence?: number;
      };
    }>;
  }) => {
    if (!active || !payload || !payload.length) return null;

    const item = payload[0].payload;
    const isPred = item.isPrediction;

    return (
      <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-lg">
        <p className="font-semibold text-gray-800 mb-2">
          {item.year}
          {isPred && (
            <span className="ml-2 text-xs text-purple-600 font-normal">
              (Predicted)
            </span>
          )}
        </p>
        <div className="space-y-1">
          <p className="text-sm text-gray-700">
            NDVI: <span className="font-semibold">{item.ndvi?.toFixed(3)}</span>
          </p>
          {isPred && (
            <>
              <p className="text-xs text-gray-600">
                Range: {item.lower_bound?.toFixed(3)} -{" "}
                {item.upper_bound?.toFixed(3)}
              </p>
              <p className="text-xs text-purple-600">
                Confidence: {((item.confidence || 0) * 100).toFixed(0)}%
              </p>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Vegetation Health Trend
          </h2>
          <p className="text-sm text-gray-600">
            Historical NDVI{" "}
            {showPredictions && predictions.length > 0 && "+ AI Predictions"}
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg">
          {trendUp ? (
            <TrendingUp className="w-5 h-5 text-green-600" />
          ) : (
            <TrendingDown className="w-5 h-5 text-red-600" />
          )}
          <span
            className={`font-semibold ${
              trendUp ? "text-green-600" : "text-red-600"
            }`}
          >
            {trendUp ? "+" : ""}
            {changePercent}%
          </span>
        </div>
      </div>

      {/* Statistics panel */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-600 mb-1">Average NDVI</p>
          <p className="text-lg font-bold text-gray-800">{avgNDVI}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-600 mb-1">Peak Value</p>
          <p className="text-lg font-bold text-green-600">{maxNDVI}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-600 mb-1">Lowest Value</p>
          <p className="text-lg font-bold text-orange-600">{minNDVI}</p>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart
          data={combinedData}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorNDVI" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="colorPrediction" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a855f7" stopOpacity={0.6} />
              <stop offset="95%" stopColor="#a855f7" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="year"
            stroke="#6b7280"
            style={{ fontSize: "0.875rem" }}
          />
          <YAxis
            domain={[0.3, 0.8]}
            stroke="#6b7280"
            style={{ fontSize: "0.875rem" }}
            label={{
              value: "NDVI",
              angle: -90,
              position: "insideLeft",
              style: { fontSize: "0.875rem" },
            }}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine
            x={selectedYear}
            stroke="#3b82f6"
            strokeWidth={2}
            label={{
              value: `${selectedYear}`,
              position: "top",
              fill: "#3b82f6",
              fontSize: 12,
            }}
          />

          {/* Historical data area */}
          <Area
            type="monotone"
            dataKey="ndvi"
            stroke="#10b981"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorNDVI)"
            connectNulls={false}
          />

          {/* Prediction area (if showing) */}
          {showPredictions && predictions.length > 0 && (
            <Area
              type="monotone"
              dataKey="ndvi"
              stroke="#a855f7"
              strokeWidth={2}
              strokeDasharray="5 5"
              fillOpacity={1}
              fill="url(#colorPrediction)"
              connectNulls={true}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-8 h-0.5 bg-green-500"></div>
          <span>Historical</span>
        </div>
        {showPredictions && predictions.length > 0 && (
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-0.5 bg-purple-500"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #a855f7, #a855f7 5px, transparent 5px, transparent 10px)",
              }}
            ></div>
            <span>Predicted</span>
            <Sparkles className="w-3 h-3 text-purple-500" />
          </div>
        )}
        <div className="flex items-center gap-2">
          <div className="w-0.5 h-6 bg-blue-500"></div>
          <span>Selected Year</span>
        </div>
      </div>
    </div>
  );
}
