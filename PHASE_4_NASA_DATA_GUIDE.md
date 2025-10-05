# Phase 4: Real NASA Data Integration Guide

## 🎯 Goal
Replace mock biome data with actual NASA MODIS NDVI satellite imagery.

## 🛰️ Data Source: NASA MODIS

### What is MODIS NDVI?
- **MODIS**: Moderate Resolution Imaging Spectroradiometer
- **NDVI**: Normalized Difference Vegetation Index (-1 to +1)
- **Resolution**: 250m to 1km per pixel
- **Frequency**: 16-day composite (updated twice per month)
- **Coverage**: Global, 2000-present
- **Free**: Yes, publicly available!

### NDVI Interpretation
| NDVI Range | Meaning |
|------------|---------|
| -1 to 0 | Water, snow, barren land |
| 0 to 0.2 | Sparse vegetation, desert |
| 0.2 to 0.4 | Shrubland, grassland |
| 0.4 to 0.6 | Moderate vegetation |
| 0.6 to 0.8 | Dense vegetation, forests |
| 0.8 to 1.0 | Very dense tropical rainforest |

## 🔧 Integration Options

### Option 1: Google Earth Engine (RECOMMENDED) ⭐

**Pros:**
- Most powerful option
- Built-in processing functions
- Fast global queries
- Free tier: 250,000 requests/day
- JavaScript and Python APIs
- No need to download/store data

**Cons:**
- Requires backend service (Python or Node.js)
- Learning curve for Earth Engine API
- Rate limits on free tier

**Setup Time:** 2-3 hours

#### Implementation Steps

1. **Sign up for Earth Engine**
   - Visit: https://earthengine.google.com/signup/
   - Request access (usually approved within 1-2 days)
   - Create a Google Cloud Project

2. **Install Earth Engine Python API**
   ```bash
   pip install earthengine-api
   ```

3. **Authenticate**
   ```bash
   earthengine authenticate
   ```

4. **Create Python Backend Service**
   - Set up FastAPI or Flask endpoint
   - Query MODIS data from Earth Engine
   - Return GeoJSON to Next.js frontend

5. **Query MODIS NDVI**
   ```python
   import ee
   
   # MOD13Q1 = MODIS Terra 16-day NDVI (250m resolution)
   dataset = ee.ImageCollection('MODIS/006/MOD13Q1')
   
   # Filter by date and select NDVI band
   ndvi = dataset.filterDate('2023-01-01', '2023-12-31') \
                 .select('NDVI') \
                 .mean()
   
   # Sample points and export as GeoJSON
   ```

---

### Option 2: NASA Earthdata API (DIRECT)

**Pros:**
- Official NASA source
- Most comprehensive data
- Historical archives back to 2000
- Direct access, no intermediary

**Cons:**
- Complex authentication (OAuth)
- HDF file format requires processing
- Large file downloads (GB)
- Need to store/process locally
- More coding required

**Setup Time:** 3-4 hours

#### Implementation Steps

1. **Create NASA Earthdata Account**
   - Visit: https://urs.earthdata.nasa.gov/users/new
   - Register for free

2. **Generate App Token**
   - Go to: https://urs.earthdata.nasa.gov/profile
   - Generate token for API access

3. **Install Processing Libraries**
   ```bash
   pip install pyhdf numpy gdal rasterio
   ```

4. **Download MODIS Data**
   ```python
   # Use requests with OAuth token
   # Download HDF files from NASA servers
   # Files are ~50MB each
   ```

5. **Process HDF Files**
   ```python
   from pyhdf.SD import SD
   
   # Extract NDVI band from HDF
   # Convert to GeoJSON
   # Apply scaling factors
   ```

---

### Option 3: Pre-processed Dataset (FASTEST FOR USERS)

**Pros:**
- Instant loading for users
- No processing delays
- Can use vector tiles for efficiency
- Host on CDN (Cloudflare, AWS)
- Works offline once cached

**Cons:**
- Need to pre-process all years
- Large storage requirements (GB)
- Updates require regeneration
- Initial setup is time-consuming

**Setup Time:** 4-5 hours (one-time)

#### Implementation Steps

1. **Download Global NDVI Tiles**
   - Use Earth Engine to export tiles
   - Or download from NASA directly
   - Process for years 2010-2024

2. **Convert to Web Format**
   ```bash
   # Convert HDF/GeoTIFF to GeoJSON or MVT
   gdal_translate -of GeoJSON input.hdf output.geojson
   
   # Or create vector tiles
   tippecanoe -o output.mbtiles input.geojson
   ```

3. **Upload to Cloud Storage**
   - AWS S3 + CloudFront
   - Google Cloud Storage
   - Cloudflare R2

4. **Serve via CDN**
   ```typescript
   // Fetch from CDN instead of API
   const url = `https://cdn.example.com/ndvi/2023.geojson`;
   ```

---

## 🚀 Recommended Approach: Google Earth Engine

I recommend **Option 1 (Google Earth Engine)** because:
1. ✅ No data storage needed
2. ✅ Always up-to-date data
3. ✅ Powerful processing capabilities
4. ✅ Free tier is generous
5. ✅ Well-documented API

### Quick Start with Earth Engine

#### Step 1: Create Python Backend

Create `server/earth_engine_api.py`:

```python
import ee
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import json

# Initialize Earth Engine
ee.Initialize()

app = FastAPI()

# Allow CORS from Next.js dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/ndvi")
async def get_ndvi(year: int = 2023, sample_points: int = 1000):
    try:
        # Define MODIS NDVI dataset
        dataset = ee.ImageCollection('MODIS/006/MOD13Q1')
        
        # Filter by year
        start_date = f'{year}-01-01'
        end_date = f'{year}-12-31'
        
        ndvi = dataset.filterDate(start_date, end_date) \
                      .select('NDVI') \
                      .mean()
        
        # Scale NDVI values (MODIS uses 0-10000, convert to 0-1)
        ndvi = ndvi.divide(10000)
        
        # Create random sample points globally
        sample_region = ee.Geometry.Rectangle([-180, -60, 180, 60])
        points = ndvi.sample(
            region=sample_region,
            scale=5000,  # 5km spacing
            numPixels=sample_points,
            geometries=True
        )
        
        # Convert to GeoJSON
        geojson = points.getInfo()
        
        # Format for frontend
        features = []
        for feature in geojson['features']:
            coords = feature['geometry']['coordinates']
            ndvi_value = feature['properties'].get('NDVI', 0)
            
            features.append({
                'type': 'Feature',
                'geometry': {
                    'type': 'Point',
                    'coordinates': coords
                },
                'properties': {
                    'ndvi': round(ndvi_value, 3),
                    'year': year
                }
            })
        
        return {
            'type': 'FeatureCollection',
            'features': features,
            'metadata': {
                'year': year,
                'source': 'MODIS/006/MOD13Q1',
                'points': len(features)
            }
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

#### Step 2: Install Dependencies

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install packages
pip install earthengine-api fastapi uvicorn python-dotenv
```

#### Step 3: Run Python Server

```bash
python server/earth_engine_api.py
```

Server runs at http://localhost:8000

#### Step 4: Update Next.js API Route

Modify `client/app/api/nasa/vegetation/route.ts`:

```typescript
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const year = parseInt(searchParams.get("year") || "2023");
  const dataset = searchParams.get("dataset") || "NDVI";
  
  try {
    // Call Python backend (Earth Engine)
    const response = await fetch(
      `http://localhost:8000/api/ndvi?year=${year}&sample_points=1000`,
      { cache: 'force-cache', next: { revalidate: 3600 } } // Cache for 1 hour
    );
    
    if (!response.ok) {
      throw new Error('Earth Engine API error');
    }
    
    const data = await response.json();
    
    return NextResponse.json({
      success: true,
      data,
      metadata: {
        year,
        dataset,
        source: "NASA MODIS Terra (Google Earth Engine)",
        resolution: "250m",
        updateFrequency: "16-day composite",
        generatedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("NASA API Error:", error);
    // Fallback to mock data if Earth Engine fails
    return NextResponse.json({
      success: true,
      data: generateRealisticVegetationData(year, dataset),
      metadata: {
        year,
        dataset,
        source: "Mock Data (Earth Engine unavailable)",
        generatedAt: new Date().toISOString(),
      },
    });
  }
}
```

---

## 🧪 Testing Real Data

### 1. Test Python Backend
```bash
curl http://localhost:8000/api/ndvi?year=2023
```

Expected response:
```json
{
  "type": "FeatureCollection",
  "features": [...],
  "metadata": {
    "year": 2023,
    "source": "MODIS/006/MOD13Q1",
    "points": 1000
  }
}
```

### 2. Test Next.js API
```bash
curl http://localhost:3000/api/nasa/vegetation?year=2023
```

### 3. Test in Browser
Visit http://localhost:3000/explore and watch the map!

---

## 📊 Data Quality Improvements

Once you have real data, add these filters:

```python
# Filter out water and clouds
ndvi = ndvi.updateMask(ndvi.gt(0))  # Remove water (NDVI < 0)
ndvi = ndvi.updateMask(ndvi.lt(1))  # Remove anomalies (NDVI > 1)

# Remove cloud-affected pixels
qa = dataset.select('SummaryQA')
ndvi = ndvi.updateMask(qa.eq(0))  # Only keep highest quality pixels
```

---

## 🔐 Environment Variables

Add to `client/.env.local`:
```env
# Mapbox
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token

# Python Backend (Earth Engine)
EARTH_ENGINE_API_URL=http://localhost:8000
```

Add to `server/.env`:
```env
# Google Cloud credentials (for Earth Engine)
GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json
```

---

## 📈 Performance Optimization

### Caching Strategy
```typescript
// Cache Earth Engine responses for 1 hour
export const revalidate = 3600;

// Or use Redis for persistent cache
import { Redis } from '@upstash/redis';
const redis = Redis.fromEnv();

const cacheKey = `ndvi:${year}:${dataset}`;
const cached = await redis.get(cacheKey);
if (cached) return cached;

// Fetch from Earth Engine
const data = await fetchEarthEngine(year);
await redis.set(cacheKey, data, { ex: 3600 });
```

### Progressive Loading
```typescript
// Load low-resolution first, then high-res
1. Fetch 100 points (fast)
2. Display immediately
3. Fetch 1000 points in background
4. Update map
```

---

## 🚧 Fallback Strategy

Always have a fallback:
```typescript
try {
  // Try Earth Engine
  return await fetchEarthEngine(year);
} catch (earthEngineError) {
  try {
    // Try NASA Earthdata
    return await fetchNASAEarthdata(year);
  } catch (nasaError) {
    // Fall back to cached/mock data
    return getMockData(year);
  }
}
```

---

## 📅 Timeline

| Task | Time | Status |
|------|------|--------|
| Sign up for Earth Engine | 5 min | ⏳ |
| Wait for approval | 1-2 days | ⏳ |
| Set up Python backend | 1 hour | ⏳ |
| Test Earth Engine queries | 30 min | ⏳ |
| Update Next.js API | 30 min | ⏳ |
| Test end-to-end | 30 min | ⏳ |
| Add error handling | 30 min | ⏳ |
| Deploy Python service | 1 hour | ⏳ |

**Total: ~4 hours + waiting for approval**

---

## 🎯 Next Steps

1. **Sign up for Google Earth Engine** (do this first - approval takes 1-2 days)
2. While waiting, **prepare Python backend** structure
3. **Test with mock data** until approval comes
4. **Switch to real data** once approved
5. **Optimize and cache** for production

---

## 📚 Resources

- Earth Engine Signup: https://earthengine.google.com/signup/
- Earth Engine Docs: https://developers.google.com/earth-engine
- MODIS Dataset: https://lpdaac.usgs.gov/products/mod13q1v006/
- Python Earth Engine: https://github.com/google/earthengine-api
- FastAPI Tutorial: https://fastapi.tiangolo.com/tutorial/

Ready to start? Let me know when you've signed up for Earth Engine! 🚀
