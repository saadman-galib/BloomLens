# Phase 5: AI Bloom Prediction Implementation Guide

## 🎯 Goal
Add machine learning capabilities to predict future vegetation bloom patterns based on historical NDVI data.

## 🧠 AI/ML Approach

### What We're Predicting
- **Input**: Historical NDVI values (2010-2024)
- **Output**: Predicted NDVI for future months/years
- **Use Case**: Help farmers, ecologists, and researchers anticipate vegetation changes

### Why This Matters
- 🌾 **Agriculture**: Plan crop cycles
- 🌳 **Forestry**: Predict bloom seasons
- 🔥 **Wildfire Risk**: Anticipate dry vegetation
- 🦋 **Ecology**: Track migration patterns
- 🌍 **Climate**: Monitor vegetation health

## 📊 ML Model Options

### Option 1: TensorFlow.js (CLIENT-SIDE) ⭐ RECOMMENDED

**Pros:**
- ✅ Runs in browser (no backend needed)
- ✅ Fast predictions (< 100ms)
- ✅ No server costs
- ✅ Privacy-friendly (data stays local)
- ✅ Easy to deploy (just frontend code)

**Cons:**
- ❌ Limited model complexity
- ❌ Slower training (if done in browser)
- ❌ Limited to JavaScript environment

**Best For:** Simple time-series prediction, lightweight models

---

### Option 2: Python Backend (SERVER-SIDE)

**Pros:**
- ✅ More powerful models (Prophet, LSTM, etc.)
- ✅ Better accuracy
- ✅ Can handle complex data
- ✅ Pre-trained models available

**Cons:**
- ❌ Requires backend server
- ❌ API latency (~200-500ms)
- ❌ Server costs
- ❌ More deployment complexity

**Best For:** Production applications, high accuracy requirements

---

### Option 3: Hybrid Approach

**Pros:**
- ✅ Best of both worlds
- ✅ Pre-compute predictions, serve via API
- ✅ Fast client experience
- ✅ Complex models possible

**Cons:**
- ❌ Most complex to set up
- ❌ Requires both frontend and backend work

**Best For:** Large-scale applications with many users

## 🚀 Quick Start: TensorFlow.js Implementation

Let's implement a simple LSTM (Long Short-Term Memory) model that runs in the browser!

### Step 1: Install TensorFlow.js

```bash
cd client
npm install @tensorflow/tfjs @tensorflow/tfjs-vis
```

### Step 2: Create AI Prediction Model

This model will:
1. Take historical NDVI data (15 years)
2. Learn seasonal patterns
3. Predict next 6-12 months

### Architecture

```
Input Layer (15 timesteps × 1 feature)
    ↓
LSTM Layer (32 units)
    ↓
Dropout (0.2 - prevent overfitting)
    ↓
LSTM Layer (16 units)
    ↓
Dense Layer (8 units)
    ↓
Output Layer (1 value - predicted NDVI)
```

### Key Concepts

**LSTM (Long Short-Term Memory)**
- Type of neural network for sequences
- "Remembers" past patterns
- Good for time-series data (NDVI over years)

**Training**
- Feed historical data
- Model learns seasonal patterns
- Adjusts weights to minimize error

**Prediction**
- Input: Last 15 NDVI values
- Output: Next NDVI value
- Repeat to predict multiple months ahead

## 🎨 UI Components

### 1. Prediction Button
```typescript
<button onClick={handlePredict}>
  <Sparkles /> Predict Next Bloom
</button>
```

### 2. Prediction Visualization
- Chart showing historical + predicted values
- Confidence intervals (shaded area)
- Comparison with typical patterns

### 3. Insights Panel
- "Peak bloom expected: May 2025"
- "Confidence: 78%"
- "Compared to last year: +15% greener"

## 📈 Simple Prediction Algorithm (No ML)

For MVP, we can start with a statistical approach:

### Seasonal Average Method
```typescript
function predictNDVI(historicalData: number[], targetMonth: number): number {
  // Average NDVI for this month across all years
  const sameMonthValues = historicalData.filter((_, i) => i % 12 === targetMonth);
  const average = sameMonthValues.reduce((a, b) => a + b) / sameMonthValues.length;
  
  // Add trend adjustment (climate change)
  const trend = calculateTrend(historicalData);
  
  return average + trend;
}
```

### Pros of Simple Method:
- ✅ No ML library needed
- ✅ Fast (< 1ms)
- ✅ Easy to understand
- ✅ Surprisingly accurate for seasonal data

### Cons:
- ❌ No complex pattern learning
- ❌ Can't adapt to anomalies
- ❌ Less impressive than ML

## 🔧 Implementation Plan

### Phase 5A: Basic Prediction (2 hours)
1. Create prediction utility functions
2. Add "Predict" button to UI
3. Show predicted NDVI on chart
4. Display confidence level

### Phase 5B: ML Model (4 hours)
1. Install TensorFlow.js
2. Create LSTM model
3. Train on historical data
4. Generate predictions
5. Visualize results

### Phase 5C: Polish (2 hours)
1. Add loading states
2. Error handling
3. Caching predictions
4. Improve visualizations

## 📝 Code Examples

### Simple Moving Average Prediction

```typescript
// utils/predictions.ts
export interface PredictionResult {
  year: number;
  month: number;
  predicted_ndvi: number;
  confidence: number;
  lower_bound: number;
  upper_bound: number;
}

export function predictFutureNDVI(
  historicalData: { year: number; ndvi: number }[],
  monthsAhead: number = 6
): PredictionResult[] {
  const predictions: PredictionResult[] = [];
  
  // Calculate trend (linear regression)
  const trend = calculateLinearTrend(historicalData);
  
  // Get seasonality pattern
  const seasonality = calculateSeasonality(historicalData);
  
  // Predict future months
  const lastYear = historicalData[historicalData.length - 1].year;
  const lastMonth = 12; // Assuming annual data
  
  for (let i = 1; i <= monthsAhead; i++) {
    const targetMonth = (lastMonth + i) % 12 || 12;
    const targetYear = lastYear + Math.floor((lastMonth + i - 1) / 12);
    
    // Base prediction from trend
    const baseValue = trend.intercept + trend.slope * (targetYear - 2000);
    
    // Add seasonal component
    const seasonalAdjustment = seasonality[targetMonth - 1];
    const predicted = baseValue + seasonalAdjustment;
    
    // Calculate confidence based on historical variance
    const variance = calculateVariance(historicalData);
    const confidence = Math.max(0.3, 1 - (i * 0.08)); // Decreases with time
    
    predictions.push({
      year: targetYear,
      month: targetMonth,
      predicted_ndvi: Math.max(0, Math.min(1, predicted)),
      confidence,
      lower_bound: Math.max(0, predicted - variance),
      upper_bound: Math.min(1, predicted + variance),
    });
  }
  
  return predictions;
}

function calculateLinearTrend(data: { year: number; ndvi: number }[]) {
  const n = data.length;
  const sumX = data.reduce((sum, d) => sum + (d.year - 2000), 0);
  const sumY = data.reduce((sum, d) => sum + d.ndvi, 0);
  const sumXY = data.reduce((sum, d) => sum + (d.year - 2000) * d.ndvi, 0);
  const sumX2 = data.reduce((sum, d) => sum + Math.pow(d.year - 2000, 2), 0);
  
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  
  return { slope, intercept };
}

function calculateSeasonality(data: { year: number; ndvi: number }[]) {
  // For yearly data, return zeros (no monthly seasonality)
  // In real implementation, use monthly data
  return Array(12).fill(0);
}

function calculateVariance(data: { year: number; ndvi: number }[]) {
  const mean = data.reduce((sum, d) => sum + d.ndvi, 0) / data.length;
  const variance = data.reduce((sum, d) => sum + Math.pow(d.ndvi - mean, 2), 0) / data.length;
  return Math.sqrt(variance);
}
```

### TensorFlow.js LSTM Model

```typescript
// utils/mlModel.ts
import * as tf from '@tensorflow/tfjs';

export class NDVIPredictor {
  private model: tf.LayersModel | null = null;
  private isTraining = false;
  
  async createModel() {
    const model = tf.sequential();
    
    // Input shape: [lookback_window, features]
    model.add(tf.layers.lstm({
      units: 32,
      returnSequences: true,
      inputShape: [15, 1] // 15 years, 1 feature (NDVI)
    }));
    
    model.add(tf.layers.dropout({ rate: 0.2 }));
    
    model.add(tf.layers.lstm({
      units: 16,
      returnSequences: false
    }));
    
    model.add(tf.layers.dense({ units: 8, activation: 'relu' }));
    model.add(tf.layers.dense({ units: 1 })); // Output: single NDVI value
    
    model.compile({
      optimizer: tf.train.adam(0.001),
      loss: 'meanSquaredError',
      metrics: ['mae']
    });
    
    this.model = model;
    return model;
  }
  
  async train(historicalData: number[]) {
    if (!this.model) await this.createModel();
    this.isTraining = true;
    
    // Prepare training data (sliding window)
    const windowSize = 15;
    const X: number[][] = [];
    const y: number[] = [];
    
    for (let i = windowSize; i < historicalData.length; i++) {
      X.push(historicalData.slice(i - windowSize, i));
      y.push(historicalData[i]);
    }
    
    // Convert to tensors
    const xs = tf.tensor3d(X.map(window => window.map(v => [v])));
    const ys = tf.tensor2d(y, [y.length, 1]);
    
    // Train model
    await this.model!.fit(xs, ys, {
      epochs: 50,
      batchSize: 4,
      validationSplit: 0.2,
      callbacks: {
        onEpochEnd: (epoch, logs) => {
          console.log(`Epoch ${epoch}: loss = ${logs?.loss.toFixed(4)}`);
        }
      }
    });
    
    xs.dispose();
    ys.dispose();
    this.isTraining = false;
  }
  
  async predict(recentData: number[], stepsAhead: number = 6): Promise<number[]> {
    if (!this.model) throw new Error('Model not trained');
    
    const predictions: number[] = [];
    let input = [...recentData]; // Last 15 years
    
    for (let i = 0; i < stepsAhead; i++) {
      const inputTensor = tf.tensor3d([input.map(v => [v])]);
      const prediction = this.model.predict(inputTensor) as tf.Tensor;
      const value = (await prediction.data())[0];
      
      predictions.push(value);
      
      // Slide window: remove oldest, add prediction
      input = [...input.slice(1), value];
      
      inputTensor.dispose();
      prediction.dispose();
    }
    
    return predictions;
  }
}
```

## 🎨 UI Integration

### Update Explore Page

```typescript
// Add to explore/page.tsx
const [predictions, setPredictions] = useState<PredictionResult[]>([]);
const [isPredicting, setIsPredicting] = useState(false);

const handlePredict = async () => {
  setIsPredicting(true);
  
  try {
    // Option 1: Simple prediction (fast)
    const results = predictFutureNDVI(mockChartData, 6);
    setPredictions(results);
    
    // Option 2: ML prediction (slower, more accurate)
    // const predictor = new NDVIPredictor();
    // await predictor.train(mockChartData.map(d => d.ndvi));
    // const predicted = await predictor.predict(
    //   mockChartData.slice(-15).map(d => d.ndvi),
    //   6
    // );
    
    toast.success('Prediction complete!');
  } catch (error) {
    toast.error('Prediction failed');
  } finally {
    setIsPredicting(false);
  }
};
```

### Update Chart to Show Predictions

```typescript
<ResponsiveContainer width="100%" height={250}>
  <AreaChart data={[...mockChartData, ...predictions]}>
    {/* Historical data */}
    <Area
      dataKey="ndvi"
      stroke="#16a34a"
      fill="url(#colorNdvi)"
    />
    
    {/* Predicted data (dashed) */}
    <Area
      dataKey="predicted_ndvi"
      stroke="#f59e0b"
      strokeDasharray="5 5"
      fill="url(#colorPrediction)"
    />
    
    {/* Confidence interval */}
    <Area
      dataKey="upper_bound"
      stroke="none"
      fill="#fef3c7"
      fillOpacity={0.3}
    />
  </AreaChart>
</ResponsiveContainer>
```

## 🎯 Success Metrics

### How to Evaluate Predictions

1. **MAE (Mean Absolute Error)**
   ```typescript
   const mae = predictions.reduce((sum, pred, i) => {
     return sum + Math.abs(pred.predicted_ndvi - actual[i]);
   }, 0) / predictions.length;
   ```
   - Good: < 0.05
   - Acceptable: < 0.10
   - Poor: > 0.15

2. **Visual Inspection**
   - Predictions should follow seasonal trends
   - Not too optimistic or pessimistic
   - Confidence intervals reasonable

3. **User Feedback**
   - "Was this prediction useful?"
   - Collect actual outcomes vs predictions

## 🚀 Implementation Priority

### MVP (2-3 hours) - Do This First
1. ✅ Simple statistical prediction
2. ✅ Show on chart with dashed line
3. ✅ Display confidence level
4. ✅ "Predict" button with loading state

### Enhanced (4-6 hours) - Optional
1. 🔄 TensorFlow.js LSTM model
2. 🔄 Training progress visualization
3. 🔄 Model accuracy metrics
4. 🔄 Multiple prediction scenarios

### Production (2-3 hours) - Polish
1. 📦 Cache predictions
2. 🎨 Beautiful visualizations
3. 📊 Downloadable predictions
4. 🔔 Alerts for significant changes

## 📚 Resources

- **TensorFlow.js**: https://www.tensorflow.org/js
- **Time Series Forecasting**: https://www.tensorflow.org/tutorials/structured_data/time_series
- **LSTM Explanation**: https://colah.github.io/posts/2015-08-Understanding-LSTMs/
- **Prophet (Facebook)**: https://facebook.github.io/prophet/
- **Statistical Forecasting**: https://otexts.com/fpp3/

## 🎓 Learning Objectives

By implementing this, you'll learn:
- ✅ Time-series prediction
- ✅ Neural networks (LSTM)
- ✅ TensorFlow.js basics
- ✅ Model training and evaluation
- ✅ Data preprocessing
- ✅ Confidence intervals
- ✅ Visualization techniques

---

**Recommended Approach**: Start with simple statistical prediction (Option 1), then add ML if needed. The simple approach is often "good enough" and much faster to implement!

Ready to code? Let's start with the simple prediction approach! 🚀
