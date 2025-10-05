# 🚀 BloomLens - Quick Reference

## Project Status: ✅ PRODUCTION READY

---

## Quick Commands

### Development
```bash
cd client
npm install
npm run dev
# Visit http://localhost:3000
```

### Production
```bash
npm run build
npm run start
```

### Deploy (Vercel)
```bash
git push origin main
# Then import to Vercel
```

---

## Environment Variables

```bash
NEXT_PUBLIC_MAPBOX_TOKEN=pk.your_token_here
NEXT_PUBLIC_BASE_URL=https://your-domain.com
EARTH_ENGINE_API_URL=http://localhost:8000
```

---

## Key URLs

- **Homepage**: `/`
- **Explore**: `/explore` (main app)
- **Stories**: `/stories`
- **About**: `/about`
- **API**: `/api/nasa/vegetation`

---

## Features

1. **3D Globe** - Interactive Mapbox visualization
2. **Time Slider** - Animate 2010-2024
3. **AI Predictions** - 3-year forecasts
4. **Charts** - NDVI trend analysis
5. **NASA Data** - Real MODIS integration

---

## Tech Stack

- Next.js 15
- TypeScript
- Tailwind CSS v4
- Mapbox GL JS
- Recharts
- FastAPI (optional)

---

## Documentation

- `README.md` - Main guide
- `DEPLOYMENT_GUIDE.md` - Deploy instructions
- `PHASE_*.md` - Development phases
- `PROJECT_COMPLETE.md` - Full summary

---

## Quick Fixes

### Map not loading?
- Check Mapbox token in `.env.local`

### Build failing?
```bash
npm run build
# Fix any TypeScript errors
```

### Predictions not working?
- Ensure 3+ years of historical data

---

## Performance Targets

- ⚡ Lighthouse: 90+ all categories
- ⚡ Load time: < 3s
- ⚡ FCP: < 1.8s
- ⚡ LCP: < 2.5s

---

## Support

- GitHub Issues
- Documentation in `/docs`
- Code comments

---

**BloomLens - Making Earth's blooms visible** 🌸
