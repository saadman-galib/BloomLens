# 🚀 Production Deployment Guide

## Pre-Deployment Checklist

### 1. Environment Variables ✅

Create `.env.local` (for local) or configure in Vercel/hosting platform:

```bash
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
NEXT_PUBLIC_BASE_URL=https://your-domain.com
EARTH_ENGINE_API_URL=https://your-api-url.com (optional)
```

### 2. Build Test 🔨

Test production build locally:

```bash
cd client
npm run build
npm run start
```

Visit http://localhost:3000 and test all pages.

### 3. Performance Check ⚡

```bash
# Run Lighthouse audit
npm run build
npm run start
# Open Chrome DevTools → Lighthouse → Run audit
```

Target scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

---

## Deployment Options

### Option 1: Vercel (Recommended) ⭐

**Why Vercel?**
- Built for Next.js
- Automatic deployments
- Global CDN
- Zero configuration
- Free tier available

**Steps:**

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Production ready"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Configure environment variables:
     - `NEXT_PUBLIC_MAPBOX_TOKEN`
     - `NEXT_PUBLIC_BASE_URL`
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

**Deployment time:** ~2 minutes

---

### Option 2: Netlify 🌐

1. **Build settings:**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

2. **Deploy:**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

---

### Option 3: Docker 🐳

1. **Create Dockerfile:**
   ```dockerfile
   FROM node:20-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Build and run:**
   ```bash
   docker build -t bloomlens .
   docker run -p 3000:3000 bloomlens
   ```

---

### Option 4: Traditional Hosting 🖥️

1. **Build static export (if no server features needed):**
   ```bash
   # Update next.config.js
   output: 'export'
   
   npm run build
   # Deploy 'out' folder to any static host
   ```

---

## Post-Deployment

### 1. Verify Deployment ✅

Check these URLs:
- [ ] Homepage: https://your-domain.com
- [ ] Explore: https://your-domain.com/explore
- [ ] Stories: https://your-domain.com/stories
- [ ] About: https://your-domain.com/about
- [ ] 404 page: https://your-domain.com/nonexistent
- [ ] Sitemap: https://your-domain.com/sitemap.xml
- [ ] Robots: https://your-domain.com/robots.txt

### 2. Performance Testing 📊

```bash
# Google PageSpeed Insights
https://pagespeed.web.dev/

# WebPageTest
https://www.webpagetest.org/
```

### 3. SEO Setup 🔍

- [ ] Submit sitemap to Google Search Console
- [ ] Verify domain ownership
- [ ] Check Open Graph preview: https://www.opengraph.xyz/
- [ ] Test Twitter cards: https://cards-dev.twitter.com/validator

### 4. Analytics (Optional) 📈

Add Google Analytics or Vercel Analytics:

```tsx
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 5. Monitoring 🔔

Set up:
- Error tracking (Sentry)
- Uptime monitoring (UptimeRobot)
- Performance monitoring (Vercel Analytics)

---

## Environment-Specific Configuration

### Development
```bash
npm run dev
```
- Hot reload
- Source maps
- Error overlays

### Production
```bash
npm run build && npm run start
```
- Optimized build
- Minified code
- Image optimization
- Static generation

---

## Troubleshooting

### Build Fails

**Issue:** TypeScript errors
```bash
npm run build
# Fix any type errors shown
```

**Issue:** Environment variables not found
```bash
# Check .env.local exists
# Verify variable names start with NEXT_PUBLIC_
```

### Map Not Loading

**Issue:** Mapbox token invalid
- Verify token in environment variables
- Check token is public (pk.xxx)
- Ensure token has correct scopes

### Slow Performance

**Issue:** Large bundle size
```bash
# Analyze bundle
npm run build
# Check .next/analyze/

# Solutions:
- Enable code splitting
- Lazy load components
- Optimize images
```

---

## SSL/HTTPS Setup

### Vercel
- ✅ Automatic HTTPS
- ✅ Free SSL certificate
- ✅ Auto-renewal

### Custom Server
```bash
# Use Let's Encrypt
certbot --nginx -d your-domain.com
```

---

## Maintenance

### Updates
```bash
# Update dependencies monthly
npm update
npm audit fix

# Test after updates
npm run build
npm run start
```

### Backups
- GitHub repository (automatic)
- Environment variables (manual backup)
- Database (if added later)

---

## Quick Deploy Script

```bash
#!/bin/bash
# deploy.sh

echo "🚀 Starting deployment..."

# Pull latest changes
git pull origin main

# Install dependencies
npm ci

# Run tests (if you have them)
# npm test

# Build
npm run build

# Start PM2 (for traditional servers)
# pm2 restart bloomlens

echo "✅ Deployment complete!"
```

---

## Support

- GitHub Issues: https://github.com/yourusername/bloomlens/issues
- Documentation: README.md
- NASA Data: https://earthdata.nasa.gov/

---

## Success Metrics

After deployment, monitor:
- ⚡ Page load time: < 3 seconds
- 📱 Mobile score: 90+
- 🔍 SEO score: 100
- ♿ Accessibility: 95+
- 🎯 Core Web Vitals: All green

---

**You're ready to deploy! 🚀**

Choose Vercel for easiest deployment or follow your preferred method above.
