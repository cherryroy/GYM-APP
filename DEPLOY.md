# Deployment Guide

This app is configured for static export and can be deployed to any static hosting service.

## Quick Deploy Options

### Option 1: Vercel (Recommended - One Command)

```bash
npm run build
npx vercel --prod
```

Follow the prompts. Your app will be live at a public HTTPS URL like `https://eos-gym-tracker.vercel.app`

### Option 2: Netlify

1. Build the app:
```bash
npm run build
```

2. Deploy:
```bash
npx netlify deploy --prod --dir=out
```

Or use Netlify Drop (drag the `out/` folder to https://app.netlify.com/drop)

### Option 3: GitHub Pages

1. Build:
```bash
npm run build
```

2. Push the `out/` directory to a `gh-pages` branch
3. Enable GitHub Pages in repository settings

### Option 4: Any Static Host

The `out/` directory contains the complete static site. Upload it to:
- AWS S3 + CloudFront
- Google Cloud Storage
- Azure Static Web Apps
- Cloudflare Pages
- Firebase Hosting

## Build Process

The build creates a fully static export in the `out/` directory:

```bash
npm run build
```

Output:
- HTML files for all pages
- Bundled JavaScript and CSS
- All images and assets
- Service Worker for PWA functionality
- Manifest for installability

## PWA Features (Offline Support)

The app includes a Service Worker configured via `next-pwa`. After the first visit:
- All assets are cached
- The app works completely offline
- Users can install it as a native app

## Testing the Static Build Locally

Serve the `out/` directory:

```bash
npx serve out -p 3000
```

Then visit http://localhost:3000

## Environment Requirements

None! The app:
- Has no backend
- Uses no environment variables
- Stores all data locally in IndexedDB
- Requires no API keys
- Works on any static host

## Mobile Installation

After deployment:

### iOS (Safari)
1. Visit the app URL
2. Tap the Share button
3. Scroll down and tap "Add to Home Screen"
4. Tap "Add"

### Android (Chrome)
1. Visit the app URL  
2. Tap the menu (three dots)
3. Tap "Add to Home screen"
4. Tap "Add"

## Custom Domain

Most hosting services support custom domains:

**Vercel:**
```bash
vercel domains add yourdomain.com
```

**Netlify:**
Settings → Domain management → Add custom domain

## HTTPS

All recommended hosting services provide automatic HTTPS via Let's Encrypt or similar.

## Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Test the `out/` folder locally with `npx serve out`
- [ ] Deploy to hosting service
- [ ] Visit the public URL
- [ ] Test on mobile device
- [ ] Install as PWA (Add to Home Screen)
- [ ] Test offline functionality

## Verifying PWA Features

After deployment:

1. Open Chrome DevTools
2. Go to Application tab
3. Check:
   - Service Worker is registered
   - Manifest is present
   - Cache Storage contains assets
4. Test offline: disconnect network, reload page

## Continuous Deployment

### Vercel (Auto-deploy on git push)

```bash
vercel link
```

Then every `git push` to main automatically deploys.

### Netlify (Auto-deploy on git push)

Connect your GitHub repository in Netlify dashboard. Configure:
- Build command: `npm run build`
- Publish directory: `out`

## Performance

The static export is highly optimized:
- No server-side rendering overhead
- Fast initial page load
- Efficient caching
- CDN distribution (on Vercel/Netlify)

## Troubleshooting

**Build fails with "cacheComponents" error:**
- Already fixed - `output: 'export'` is properly configured

**Images not loading:**
- Ensure `images.unoptimized: true` is in next.config.ts (already set)

**PWA not installing:**
- Check that manifest.json is accessible
- Verify HTTPS is enabled
- Clear browser cache and try again

**Data not persisting:**
- IndexedDB is browser-specific
- Export/Import feature allows data transfer between devices

## For Charan

After deployment, you'll have a public HTTPS URL you can:
- Bookmark on your iPhone
- Install as a home screen app
- Use at the gym (works offline!)
- Access from any device

The URL will look like:
`https://eos-gym-tracker.vercel.app` or similar

---

**Last Updated:** December 3, 2026
