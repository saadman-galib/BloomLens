"""
BloomLens Earth Engine API Server

This backend service queries NASA MODIS data from Google Earth Engine
and serves it to the Next.js frontend.

Requirements:
- Python 3.8+
- earthengine-api
- fastapi
- uvicorn

Setup:
1. pip install -r requirements.txt
2. earthengine authenticate
3. python earth_engine_api.py

Usage:
- GET /api/ndvi?year=2023&sample_points=1000
- GET /health
"""

import ee
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
import json
from datetime import datetime

# Initialize Earth Engine
try:
    ee.Initialize()
    print("✅ Earth Engine initialized successfully")
except Exception as e:
    print(f"⚠️  Earth Engine initialization failed: {e}")
    print("Run 'earthengine authenticate' to set up credentials")

app = FastAPI(
    title="BloomLens Earth Engine API",
    description="NASA MODIS vegetation data service",
    version="1.0.0"
)

# CORS configuration for Next.js
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        # Add production domain when deployed
        # "https://bloomlens.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """Root endpoint - health check"""
    return {
        "service": "BloomLens Earth Engine API",
        "status": "running",
        "version": "1.0.0",
        "endpoints": {
            "/api/ndvi": "Get MODIS NDVI data",
            "/health": "Health check"
        }
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    try:
        # Test Earth Engine connection
        ee.Number(1).getInfo()
        return {
            "status": "healthy",
            "earth_engine": "connected",
            "timestamp": datetime.utcnow().isoformat()
        }
    except Exception as e:
        return {
            "status": "degraded",
            "earth_engine": "disconnected",
            "error": str(e),
            "timestamp": datetime.utcnow().isoformat()
        }


@app.get("/api/ndvi")
async def get_ndvi(
    year: int = Query(2023, ge=2000, le=2024, description="Year to fetch data for"),
    sample_points: int = Query(1000, ge=100, le=5000, description="Number of sample points"),
    min_ndvi: float = Query(0.0, ge=-1.0, le=1.0, description="Minimum NDVI threshold"),
    max_ndvi: float = Query(1.0, ge=-1.0, le=1.0, description="Maximum NDVI threshold"),
):
    """
    Fetch MODIS NDVI data from Google Earth Engine
    
    Parameters:
    - year: Year to fetch (2000-2024)
    - sample_points: Number of points to sample (100-5000)
    - min_ndvi: Minimum NDVI value to include
    - max_ndvi: Maximum NDVI value to include
    
    Returns:
    - GeoJSON FeatureCollection with NDVI points
    """
    try:
        print(f"📡 Fetching NDVI data for year {year} ({sample_points} points)...")
        
        # Define MODIS NDVI dataset (Terra, 250m, 16-day composite)
        dataset = ee.ImageCollection('MODIS/006/MOD13Q1')
        
        # Filter by year
        start_date = f'{year}-01-01'
        end_date = f'{year}-12-31'
        
        # Get NDVI band and compute annual mean
        ndvi = dataset.filterDate(start_date, end_date) \
                      .select('NDVI') \
                      .mean()
        
        # Scale NDVI values (MODIS uses 0-10000, convert to 0-1)
        ndvi = ndvi.divide(10000)
        
        # Apply quality filters
        ndvi = ndvi.updateMask(ndvi.gte(min_ndvi))  # Remove values below threshold
        ndvi = ndvi.updateMask(ndvi.lte(max_ndvi))  # Remove values above threshold
        
        # Define global sample region (exclude poles)
        sample_region = ee.Geometry.Rectangle([-180, -60, 180, 60])
        
        # Sample random points
        points = ndvi.sample(
            region=sample_region,
            scale=5000,  # 5km spacing between samples
            numPixels=sample_points,
            seed=year,  # Use year as seed for consistent results
            geometries=True
        )
        
        # Convert to Python dictionary
        print("🔄 Converting to GeoJSON...")
        geojson = points.getInfo()
        
        # Format features for frontend
        features = []
        for feature in geojson.get('features', []):
            if 'geometry' not in feature or 'coordinates' not in feature['geometry']:
                continue
                
            coords = feature['geometry']['coordinates']
            ndvi_value = feature['properties'].get('NDVI', 0)
            
            # Skip invalid values
            if ndvi_value < min_ndvi or ndvi_value > max_ndvi:
                continue
            
            features.append({
                'type': 'Feature',
                'geometry': {
                    'type': 'Point',
                    'coordinates': [coords[0], coords[1]]
                },
                'properties': {
                    'ndvi': round(float(ndvi_value), 3),
                    'year': year,
                    'source': 'MODIS/006/MOD13Q1'
                }
            })
        
        print(f"✅ Successfully fetched {len(features)} NDVI points")
        
        return {
            'type': 'FeatureCollection',
            'features': features,
            'metadata': {
                'year': year,
                'dataset': 'MODIS/006/MOD13Q1',
                'source': 'Google Earth Engine',
                'resolution': '250m',
                'composite': '16-day annual mean',
                'points': len(features),
                'requested_points': sample_points,
                'min_ndvi': min_ndvi,
                'max_ndvi': max_ndvi,
                'generated_at': datetime.utcnow().isoformat()
            }
        }
        
    except Exception as e:
        print(f"❌ Error fetching NDVI data: {e}")
        raise HTTPException(
            status_code=500,
            detail={
                "error": "Failed to fetch NDVI data from Earth Engine",
                "message": str(e),
                "year": year
            }
        )


@app.get("/api/ndvi/timeseries")
async def get_ndvi_timeseries(
    lat: float = Query(..., ge=-90, le=90, description="Latitude"),
    lon: float = Query(..., ge=-180, le=180, description="Longitude"),
    start_year: int = Query(2010, ge=2000, le=2024),
    end_year: int = Query(2024, ge=2000, le=2024),
):
    """
    Get NDVI time series for a specific location
    
    Parameters:
    - lat: Latitude (-90 to 90)
    - lon: Longitude (-180 to 180)
    - start_year: Start year (2000-2024)
    - end_year: End year (2000-2024)
    
    Returns:
    - Array of {year, ndvi} objects
    """
    try:
        print(f"📊 Fetching time series for ({lat}, {lon}) from {start_year} to {end_year}")
        
        # Create point geometry
        point = ee.Geometry.Point([lon, lat])
        
        # Fetch data for each year
        timeseries = []
        for year in range(start_year, end_year + 1):
            dataset = ee.ImageCollection('MODIS/006/MOD13Q1')
            
            start_date = f'{year}-01-01'
            end_date = f'{year}-12-31'
            
            ndvi = dataset.filterDate(start_date, end_date) \
                          .select('NDVI') \
                          .mean() \
                          .divide(10000)
            
            # Get value at point
            value = ndvi.reduceRegion(
                reducer=ee.Reducer.mean(),
                geometry=point,
                scale=250
            ).getInfo()
            
            ndvi_value = value.get('NDVI', None)
            if ndvi_value is not None:
                timeseries.append({
                    'year': year,
                    'ndvi': round(float(ndvi_value), 3)
                })
        
        print(f"✅ Fetched {len(timeseries)} years of data")
        
        return {
            'location': {'lat': lat, 'lon': lon},
            'data': timeseries,
            'metadata': {
                'start_year': start_year,
                'end_year': end_year,
                'dataset': 'MODIS/006/MOD13Q1',
                'generated_at': datetime.utcnow().isoformat()
            }
        }
        
    except Exception as e:
        print(f"❌ Error fetching time series: {e}")
        raise HTTPException(
            status_code=500,
            detail={"error": "Failed to fetch time series", "message": str(e)}
        )


if __name__ == "__main__":
    import uvicorn
    
    print("🚀 Starting BloomLens Earth Engine API...")
    print("📍 Server will be available at http://localhost:8000")
    print("📖 API docs at http://localhost:8000/docs")
    
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        log_level="info"
    )
