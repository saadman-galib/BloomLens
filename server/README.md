# BloomLens Earth Engine API Server

Python backend service that fetches real NASA MODIS vegetation data from Google Earth Engine.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd server
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install packages
pip install -r requirements.txt
```

### 2. Authenticate with Earth Engine

```bash
earthengine authenticate
```

This will open a browser for you to authorize access to your Google Earth Engine account.

### 3. Run the Server

```bash
python earth_engine_api.py
```

Server will start at http://localhost:8000

## 📡 API Endpoints

### GET /api/ndvi

Fetch MODIS NDVI data points for a given year.

**Parameters:**
- `year` (int): Year to fetch (2000-2024). Default: 2023
- `sample_points` (int): Number of points to sample (100-5000). Default: 1000
- `min_ndvi` (float): Minimum NDVI threshold (0.0-1.0). Default: 0.0
- `max_ndvi` (float): Maximum NDVI threshold (0.0-1.0). Default: 1.0

**Example:**
```bash
curl "http://localhost:8000/api/ndvi?year=2023&sample_points=1000"
```

**Response:**
```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [-74.006, 40.7128]
      },
      "properties": {
        "ndvi": 0.654,
        "year": 2023,
        "source": "MODIS/006/MOD13Q1"
      }
    }
  ],
  "metadata": {
    "year": 2023,
    "dataset": "MODIS/006/MOD13Q1",
    "points": 1000,
    "generated_at": "2025-10-05T12:00:00Z"
  }
}
```

### GET /api/ndvi/timeseries

Get NDVI time series for a specific location.

**Parameters:**
- `lat` (float): Latitude (-90 to 90)
- `lon` (float): Longitude (-180 to 180)
- `start_year` (int): Start year. Default: 2010
- `end_year` (int): End year. Default: 2024

**Example:**
```bash
curl "http://localhost:8000/api/ndvi/timeseries?lat=40.7128&lon=-74.006&start_year=2010&end_year=2024"
```

### GET /health

Health check endpoint.

```bash
curl http://localhost:8000/health
```

## 🔧 Configuration

Create a `.env` file in the `server` directory:

```env
# Optional: Google Cloud service account
GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json

# Optional: Port configuration
PORT=8000

# Optional: CORS origins
CORS_ORIGINS=http://localhost:3000,https://bloomlens.vercel.app
```

## 📊 Data Source

- **Dataset**: MODIS/006/MOD13Q1
- **Satellite**: Terra
- **Resolution**: 250m
- **Frequency**: 16-day composite
- **Coverage**: Global (2000-present)
- **Band**: NDVI (Normalized Difference Vegetation Index)

## 🐛 Troubleshooting

### Earth Engine authentication failed

```bash
# Re-authenticate
earthengine authenticate
```

### Module not found

```bash
# Make sure virtual environment is activated
source venv/bin/activate  # or venv\Scripts\activate on Windows

# Reinstall dependencies
pip install -r requirements.txt
```

### Port already in use

Change the port in `earth_engine_api.py`:

```python
uvicorn.run(app, host="0.0.0.0", port=8001)  # Change to 8001
```

## 🚀 Deployment

### Option 1: Deploy to Google Cloud Run

```bash
# Build container
gcloud builds submit --tag gcr.io/YOUR_PROJECT/bloomlens-api

# Deploy
gcloud run deploy bloomlens-api \
  --image gcr.io/YOUR_PROJECT/bloomlens-api \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### Option 2: Deploy to Heroku

```bash
# Create Procfile
echo "web: uvicorn earth_engine_api:app --host 0.0.0.0 --port $PORT" > Procfile

# Deploy
git push heroku main
```

### Option 3: Deploy to Railway

1. Connect GitHub repo to Railway
2. Set start command: `uvicorn earth_engine_api:app --host 0.0.0.0 --port $PORT`
3. Deploy

## 📚 Resources

- [Google Earth Engine](https://earthengine.google.com/)
- [Earth Engine Python API](https://developers.google.com/earth-engine/guides/python_install)
- [MODIS Documentation](https://lpdaac.usgs.gov/products/mod13q1v006/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)

## 📝 License

MIT License - See LICENSE file for details
