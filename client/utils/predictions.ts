/**
 * AI Bloom Prediction Utilities
 *
 * Simple statistical methods for predicting future NDVI values
 * based on historical data.
 */

export interface PredictionResult {
  year: number;
  ndvi?: number; // Keep existing for historical
  predicted_ndvi?: number; // New predicted values
  confidence: number;
  lower_bound: number;
  upper_bound: number;
  isPrediction: boolean;
}

export interface TrendAnalysis {
  slope: number;
  intercept: number;
  direction: "increasing" | "decreasing" | "stable";
  change_percent: number;
}

/**
 * Predict future NDVI values using statistical methods
 *
 * @param historicalData - Array of {year, ndvi} objects
 * @param yearsAhead - Number of years to predict (default: 3)
 * @returns Array of prediction results
 */
export function predictFutureNDVI(
  historicalData: { year: number; ndvi: number }[],
  yearsAhead: number = 3
): PredictionResult[] {
  if (historicalData.length < 3) {
    throw new Error("Need at least 3 years of historical data");
  }

  // Calculate trend using linear regression
  const trend = calculateLinearTrend(historicalData);

  // Calculate historical variance for confidence intervals
  const variance = calculateVariance(historicalData);

  // Get the last year in historical data
  const lastYear = historicalData[historicalData.length - 1].year;

  // Generate predictions
  const predictions: PredictionResult[] = [];

  for (let i = 1; i <= yearsAhead; i++) {
    const targetYear = lastYear + i;

    // Linear prediction based on trend
    const yearsSince2000 = targetYear - 2000;
    const basePredict = trend.intercept + trend.slope * yearsSince2000;

    // Add some realistic variation (random walk)
    const randomVariation = (Math.random() - 0.5) * variance * 0.5;
    const predicted = Math.max(
      0.1,
      Math.min(0.9, basePredict + randomVariation)
    );

    // Confidence decreases with time (80% for year 1, 60% for year 3)
    const confidence = Math.max(0.5, 0.9 - i * 0.1);

    // Confidence intervals based on historical variance
    const confidenceMultiplier = 1 + (1 - confidence);
    const lower = Math.max(0, predicted - variance * confidenceMultiplier);
    const upper = Math.min(1, predicted + variance * confidenceMultiplier);

    predictions.push({
      year: targetYear,
      predicted_ndvi: parseFloat(predicted.toFixed(3)),
      confidence: parseFloat(confidence.toFixed(2)),
      lower_bound: parseFloat(lower.toFixed(3)),
      upper_bound: parseFloat(upper.toFixed(3)),
      isPrediction: true,
    });
  }

  return predictions;
}

/**
 * Calculate linear trend using least squares regression
 */
function calculateLinearTrend(data: { year: number; ndvi: number }[]): {
  slope: number;
  intercept: number;
} {
  const n = data.length;

  // Use years since 2000 for better numerical stability
  const years = data.map((d) => d.year - 2000);
  const ndvis = data.map((d) => d.ndvi);

  const sumX = years.reduce((a, b) => a + b, 0);
  const sumY = ndvis.reduce((a, b) => a + b, 0);
  const sumXY = years.reduce((sum, x, i) => sum + x * ndvis[i], 0);
  const sumX2 = years.reduce((sum, x) => sum + x * x, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  return { slope, intercept };
}

/**
 * Calculate variance (standard deviation) of NDVI values
 */
function calculateVariance(data: { year: number; ndvi: number }[]): number {
  const mean = data.reduce((sum, d) => sum + d.ndvi, 0) / data.length;
  const squaredDiffs = data.map((d) => Math.pow(d.ndvi - mean, 2));
  const variance = squaredDiffs.reduce((a, b) => a + b, 0) / data.length;
  return Math.sqrt(variance);
}

/**
 * Analyze historical trend
 */
export function analyzeTrend(
  data: { year: number; ndvi: number }[]
): TrendAnalysis {
  const trend = calculateLinearTrend(data);

  // Calculate percent change over the period
  const firstValue = data[0].ndvi;
  const lastValue = data[data.length - 1].ndvi;
  const change_percent = ((lastValue - firstValue) / firstValue) * 100;

  // Determine direction
  let direction: "increasing" | "decreasing" | "stable";
  if (Math.abs(change_percent) < 2) {
    direction = "stable";
  } else if (change_percent > 0) {
    direction = "increasing";
  } else {
    direction = "decreasing";
  }

  return {
    slope: parseFloat(trend.slope.toFixed(5)),
    intercept: parseFloat(trend.intercept.toFixed(3)),
    direction,
    change_percent: parseFloat(change_percent.toFixed(1)),
  };
}

/**
 * Get prediction insights for display
 */
export function getPredictionInsights(predictions: PredictionResult[]): {
  summary: string;
  details: string[];
  recommendation: string;
} {
  if (predictions.length === 0) {
    return {
      summary: "No predictions available",
      details: [],
      recommendation: "Add historical data to generate predictions",
    };
  }

  const firstPred = predictions[0];
  const lastPred = predictions[predictions.length - 1];

  // Determine outlook
  let outlook: string;
  if (firstPred.predicted_ndvi! > 0.7) {
    outlook = "Strong vegetation growth expected";
  } else if (firstPred.predicted_ndvi! > 0.5) {
    outlook = "Moderate vegetation growth expected";
  } else if (firstPred.predicted_ndvi! > 0.3) {
    outlook = "Low vegetation growth expected";
  } else {
    outlook = "Minimal vegetation expected";
  }

  // Calculate trend
  const trendDirection =
    lastPred.predicted_ndvi! > firstPred.predicted_ndvi!
      ? "improving"
      : lastPred.predicted_ndvi! < firstPred.predicted_ndvi!
      ? "declining"
      : "stable";

  const details = [
    `Next year NDVI: ${firstPred.predicted_ndvi?.toFixed(3)} (±${(
      firstPred.upper_bound - firstPred.predicted_ndvi!
    ).toFixed(3)})`,
    `Confidence level: ${(firstPred.confidence * 100).toFixed(0)}%`,
    `${predictions.length}-year trend: ${trendDirection}`,
    `Range: ${firstPred.lower_bound.toFixed(
      3
    )} to ${firstPred.upper_bound.toFixed(3)}`,
  ];

  let recommendation: string;
  if (firstPred.predicted_ndvi! > 0.6) {
    recommendation = "🌱 Ideal conditions for agriculture and forestry";
  } else if (firstPred.predicted_ndvi! > 0.4) {
    recommendation = "⚠️ Plan for moderate growing conditions";
  } else {
    recommendation = "🔥 Consider drought mitigation strategies";
  }

  return {
    summary: outlook,
    details,
    recommendation,
  };
}

/**
 * Combine historical and predicted data for visualization
 */
export function combineHistoricalAndPredictions(
  historical: { year: number; ndvi: number }[],
  predictions: PredictionResult[]
): PredictionResult[] {
  // Convert historical data to PredictionResult format
  const historicalFormatted: PredictionResult[] = historical.map((d) => ({
    year: d.year,
    ndvi: d.ndvi,
    confidence: 1.0, // Historical data has 100% confidence
    lower_bound: d.ndvi,
    upper_bound: d.ndvi,
    isPrediction: false,
  }));

  // Combine arrays
  return [...historicalFormatted, ...predictions];
}

/**
 * Simple moving average for smoothing
 */
export function applyMovingAverage(
  data: number[],
  windowSize: number = 3
): number[] {
  if (windowSize < 2) return data;

  const result: number[] = [];

  for (let i = 0; i < data.length; i++) {
    const start = Math.max(0, i - Math.floor(windowSize / 2));
    const end = Math.min(data.length, i + Math.ceil(windowSize / 2));
    const window = data.slice(start, end);
    const average = window.reduce((a, b) => a + b, 0) / window.length;
    result.push(average);
  }

  return result;
}
