# Quick Start Guide

Get your portfolio up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed ([Download here](https://nodejs.org/))
- Git installed ([Download here](https://git-scm.com/))
- Code editor (VS Code recommended)

## Installation

```bash
# 1. Clone or navigate to the portfolio folder
cd portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# Visit http://localhost:3000
```

## First Steps

### 1. Update Your Name & Info (2 minutes)

**File: `components/sections/Hero.tsx`**
- Line 28: Change "Daniyal Khan" to your name
- Line 33-40: Update job titles in typing animation
- Line 48-51: Write your bio
- Line 70-72: Update GitHub, LinkedIn links

### 2. Update Contact Email (1 minute)

**Files to update:**
- `components/sections/Contact.tsx` (line 16)
- `components/Footer.tsx` (line 13)

Replace `your.email@example.com` with your actual email.

### 3. Update Projects (5 minutes)

**File: `components/sections/Projects.tsx`**
- Lines 11-59: Replace with your actual projects
- Update project names, descriptions, links
- Keep placeholder images for now (replace later)

### 4. Build & Deploy (10 minutes)

```bash
# Build production version
npm run build

# Test production build locally
npm start
```

Then deploy to Vercel (easiest):
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click Deploy
5. Done! 🎉

## File Structure

```
portfolio/
├── components/
│   ├── sections/
│   │   ├── Hero.tsx          ← Update your name here
│   │   ├── About.tsx         ← Update skills & bio
│   │   ├── Projects.tsx      ← Add your projects
│   │   ├── Experience.tsx    ← Add work history
│   │   └── Contact.tsx       ← Update email
│   ├── Navbar.tsx
│   ├── Footer.tsx            ← Update social links
│   └── Globe3D.tsx
├── app/
│   ├── layout.tsx            ← Update SEO metadata
│   ├── page.tsx
│   └── globals.css
└── public/
    └── images/               ← Add your screenshots here
```

## Customization Priority

### Priority 1 - Essential (30 minutes)
- [x] Update name and title
- [x] Update social links (GitHub, LinkedIn, Email)
- [x] Update bio and description
- [x] Add your projects (use placeholders for now)
- [x] Update contact information

### Priority 2 - Important (1 hour)
- [ ] Add real project screenshots to `public/images/`
- [ ] Update skills and technologies
- [ ] Add work experience and education
- [ ] Customize colors in `tailwind.config.ts`
- [ ] Update SEO metadata in `app/layout.tsx`

### Priority 3 - Polish (2 hours)
- [ ] Replace all placeholder content
- [ ] Fine-tune animations
- [ ] Add more projects
- [ ] Test on mobile devices
- [ ] Optimize images
- [ ] Add Google Analytics (optional)

## Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server (after build)
npm start

# Check for errors
npm run lint

# Install new package
npm install package-name

# Update all packages
npm update
```

## Keyboard Shortcuts (VS Code)

- `Ctrl/Cmd + P` - Quick file search
- `Ctrl/Cmd + F` - Find in file
- `Ctrl/Cmd + Shift + F` - Find in all files
- `Ctrl/Cmd + /` - Comment/uncomment line
- `Alt + Up/Down` - Move line up/down

## Quick Tips

### Tip 1: Find & Replace
Use VS Code's find & replace to quickly update information:
- `Ctrl/Cmd + H` to open find & replace
- Replace "Daniyal Khan" with your name everywhere
- Replace "your.email@example.com" with your email

### Tip 2: Use Search
If you can't find where to update something:
- `Ctrl/Cmd + Shift + F` to search all files
- Search for the text you want to change
- Update it in the found files

### Tip 3: Check Browser Console
- Open browser dev tools (`F12`)
- Check Console tab for errors
- Fix any red errors you see

### Tip 4: Mobile Testing
- In browser, press `F12`
- Click device toggle (phone icon)
- Test different screen sizes

## Deployment Quick Reference

### Vercel (Recommended)
```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main

# 2. Go to vercel.com
# 3. Import repository
# 4. Deploy (automatic)
```

### Netlify
```bash
# 1. Build
npm run build

# 2. Drag 'out' folder to netlify.com/drop
```

## Getting Help

1. **Check Documentation:**
   - `README.md` - Full documentation
   - `CUSTOMIZATION.md` - Detailed customization guide
   - `DEPLOYMENT.md` - Deployment options

2. **Common Issues:**
   - Port 3000 already in use: Use `npm run dev -- -p 3001`
   - Build fails: Delete `node_modules` and `.next`, run `npm install` again
   - Changes not showing: Hard refresh browser (`Ctrl/Cmd + Shift + R`)

3. **Resources:**
   - [Next.js Docs](https://nextjs.org/docs)
   - [Tailwind CSS Docs](https://tailwindcss.com/docs)
   - [Framer Motion Docs](https://www.framer.com/motion/)

## Next Steps

Once your portfolio is live:

1. ✅ Share it on LinkedIn
2. ✅ Add to GitHub profile README
3. ✅ Include in your resume
4. ✅ Share with potential employers
5. ✅ Get feedback and iterate

## Support

Need help? Check these resources:
- README.md for full documentation
- CUSTOMIZATION.md for detailed guides
- DEPLOYMENT.md for hosting options
- GitHub Issues for bug reports

---

## Checklist Before Going Live

- [ ] Updated all personal information
- [ ] Added real projects (at least 3-4)
- [ ] Updated all social links
- [ ] Added work experience
- [ ] Updated contact email
- [ ] Added real project screenshots (optional)
- [ ] Tested on mobile
- [ ] Tested all links work
- [ ] No console errors
- [ ] Updated SEO metadata
- [ ] Ran `npm run build` successfully

---

**Time to complete basic setup: ~30 minutes**
**Time to fully customize: ~3-4 hours**
**Time to deploy: ~10 minutes**

Good luck! 🚀
