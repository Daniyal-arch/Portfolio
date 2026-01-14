# Deployment Guide

This guide covers deployment options for your portfolio website.

## Quick Start

1. **Install dependencies**: `npm install`
2. **Run development server**: `npm run dev`
3. **Build for production**: `npm run build`
4. **Preview production build**: `npm start`

## Deployment Options

### Option 1: Vercel (Recommended - Easiest)

Vercel is the creator of Next.js and provides the best hosting experience.

**Steps:**

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and sign up
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Next.js configuration
6. Click "Deploy"
7. Done! Your site is live at `https://your-project.vercel.app`

**Custom Domain:**
- Go to Project Settings → Domains
- Add your custom domain
- Update DNS records as instructed
- SSL certificate is automatic

**Environment Variables:**
- Go to Project Settings → Environment Variables
- Add any needed variables
- Redeploy for changes to take effect

---

### Option 2: GitHub Pages

**Steps:**

1. Update `next.config.js`:
```js
const isProd = process.env.NODE_ENV === 'production'

const nextConfig = {
  output: 'export',
  basePath: isProd ? '/portfolio' : '',
  assetPrefix: isProd ? '/portfolio/' : '',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
```

2. Add deploy script to `package.json`:
```json
{
  "scripts": {
    "deploy": "next build && npx gh-pages -d out"
  }
}
```

3. Deploy:
```bash
npm install -D gh-pages
npm run deploy
```

4. Enable GitHub Pages:
   - Go to repository Settings → Pages
   - Select `gh-pages` branch
   - Your site will be at `https://username.github.io/portfolio`

---

### Option 3: Netlify

**Steps:**

1. Push code to GitHub

2. Go to [netlify.com](https://netlify.com)

3. Click "Add new site" → "Import an existing project"

4. Connect to GitHub and select your repository

5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `out`

6. Click "Deploy site"

7. Done! Your site is live

**Custom Domain:**
- Go to Site settings → Domain management
- Add custom domain
- Update DNS records
- SSL is automatic

---

### Option 4: AWS Amplify

**Steps:**

1. Push code to GitHub

2. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)

3. Click "Connect app"

4. Select GitHub and your repository

5. Build settings (auto-detected for Next.js):
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: out
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

6. Click "Save and deploy"

---

### Option 5: Cloudflare Pages

**Steps:**

1. Push code to GitHub

2. Go to [Cloudflare Pages](https://pages.cloudflare.com)

3. Click "Create a project"

4. Connect to GitHub

5. Build settings:
   - Framework preset: Next.js (Static HTML Export)
   - Build command: `npm run build`
   - Build output directory: `out`

6. Click "Save and Deploy"

---

## Pre-Deployment Checklist

- [ ] Update personal information in all components
- [ ] Replace placeholder images with real screenshots
- [ ] Update social media links (GitHub, LinkedIn, Email)
- [ ] Update meta tags and SEO information
- [ ] Test all links and buttons
- [ ] Test responsive design on mobile
- [ ] Test form submission
- [ ] Check browser console for errors
- [ ] Test performance (PageSpeed Insights)
- [ ] Verify all animations work smoothly
- [ ] Update README with your information
- [ ] Remove or update example content

---

## Post-Deployment

### Analytics (Optional)

**Google Analytics:**

1. Get your GA tracking ID from [Google Analytics](https://analytics.google.com)

2. Add to `.env.local`:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

3. Install package:
```bash
npm install @next/third-parties
```

4. Add to `app/layout.tsx`:
```tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
    </html>
  )
}
```

---

### Performance Monitoring

Use these tools to monitor your site:

- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

---

### Custom Domain Setup

**For most hosting providers:**

1. Buy a domain from:
   - [Namecheap](https://namecheap.com)
   - [GoDaddy](https://godaddy.com)
   - [Google Domains](https://domains.google)

2. Add DNS records (provided by your hosting):
   - A record pointing to host IP
   - CNAME record for www subdomain

3. Wait for DNS propagation (up to 48 hours, usually faster)

4. SSL certificate is usually automatic

---

## Troubleshooting

**Build fails:**
- Check Node.js version (18+ required)
- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Check for TypeScript errors: `npm run lint`

**Images not loading:**
- Ensure images are in `public` folder
- Check file paths are correct
- For static export, use `unoptimized: true` in `next.config.js`

**3D Globe not working:**
- Ensure all Three.js dependencies are installed
- Check browser console for WebGL errors
- Some older browsers may not support WebGL

**Animations choppy:**
- Check device performance
- Reduce animation complexity
- Use CSS animations instead of JS where possible

---

## Need Help?

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Support](https://vercel.com/support)
- [GitHub Discussions](https://github.com/vercel/next.js/discussions)

---

Good luck with your deployment! 🚀
