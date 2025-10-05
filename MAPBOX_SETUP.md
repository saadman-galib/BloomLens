# 🗺️ Mapbox Setup Guide

## Get Your Free Mapbox Token

1. **Sign up for Mapbox** (it's free!)
   - Go to https://account.mapbox.com/auth/signup/
   - Create an account (you can use GitHub to sign in)

2. **Get your access token**
   - After signing in, go to https://account.mapbox.com/access-tokens/
   - You'll see a "Default public token" - copy this token
   - Or create a new token by clicking "Create a token"

3. **Add token to your project**
   - Open `client/.env.local` file
   - Replace `your_token_here` with your actual Mapbox token:
   
   ```
   NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ1IjoieW91cnVzZXJuYW1lIiwiYSI6ImNtNHh5ejB4eTBjZXoyanBjY3ZpZnRlOXAifQ.your_actual_token
   ```

4. **Restart the development server**
   ```bash
   cd client
   npm run dev
   ```

## ✅ Features Added

### Interactive Map
- **3D Globe view** - Beautiful globe projection
- **Satellite imagery** - Uses Mapbox satellite-streets style
- **Navigation controls** - Zoom in/out, rotate
- **Fullscreen mode** - Expand map to full screen
- **Atmosphere effect** - Space-like background with stars

### NDVI Visualization (Mock Data)
- **Heatmap layer** - Shows vegetation intensity
- **Color gradient** - Red (low) → Yellow → Green (high)
- **Interactive popups** - Click anywhere to see location info
- **Dynamic data** - Updates when you change dataset/time

### Current Mock Data
- Vegetation points around major regions:
  - Amazon rainforest
  - North American forests
  - European vegetation
  - African savannas
  - Indian subcontinent
  - Australian outback
  - Chinese forests

## 🎨 Map Styles

You can change the map style in `MapComponent.tsx`:

```typescript
style: 'mapbox://styles/mapbox/satellite-streets-v12' // Current
```

Other options:
- `mapbox://styles/mapbox/streets-v12` - Street map
- `mapbox://styles/mapbox/outdoors-v12` - Terrain
- `mapbox://styles/mapbox/light-v11` - Light
- `mapbox://styles/mapbox/dark-v11` - Dark
- `mapbox://styles/mapbox/satellite-v9` - Pure satellite

## 🚀 Next Steps

### Phase 2: Real NASA Data
Now that the map works, you can:

1. **Fetch real MODIS data** from NASA Earthdata
2. **Replace mock points** with actual NDVI values
3. **Add raster layers** for continuous coverage
4. **Implement time-based updates** when slider changes

### Example: Adding Real Data
```typescript
// In MapComponent.tsx, replace generateMockVegetationPoints() with:
async function fetchNASAData(year: number) {
  const response = await fetch(`/api/nasa/vegetation?year=${year}`);
  const data = await response.json();
  return data;
}
```

## 📚 Useful Links

- [Mapbox GL JS Docs](https://docs.mapbox.com/mapbox-gl-js/guides/)
- [Mapbox Examples](https://docs.mapbox.com/mapbox-gl-js/examples/)
- [Heatmap Tutorial](https://docs.mapbox.com/mapbox-gl-js/example/heatmap-layer/)
- [NASA Earthdata](https://earthdata.nasa.gov/)

## 🐛 Troubleshooting

### Map not showing?
- Check if Mapbox token is in `.env.local`
- Make sure `.env.local` is in the `client/` folder
- Restart the dev server after adding the token

### "Error: Invalid Token"?
- Your token might be restricted
- Go to Mapbox dashboard → Your token → Edit
- Make sure it allows public access for your domain

### Globe not showing?
- Globe projection needs Mapbox GL JS v2.9+
- Check your `package.json` for mapbox-gl version

## 💰 Mapbox Free Tier

Mapbox is free for development and small projects:
- **50,000 free map loads per month**
- No credit card required for signup
- Perfect for hackathons and demos

Need more? You can upgrade later.

---

Happy mapping! 🌍✨
