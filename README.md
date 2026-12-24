# Daniyal Khan - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features smooth animations, 3D globe visualization, and an impressive design to showcase projects and skills.

How the site is built and delivered (static export, components, trade-offs): [ARCHITECTURE.md](ARCHITECTURE.md).

## Features

- **Modern Tech Stack**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Smooth Animations**: Framer Motion for fluid, professional animations
- **3D Visualization**: Interactive 3D globe using Three.js and React Three Fiber
- **Responsive Design**: Mobile-first approach with breakpoints for all devices
- **Performance Optimized**: Lazy loading, image optimization, and 60fps animations
- **SEO Ready**: Complete meta tags and Open Graph support
- **Type-Safe**: Full TypeScript implementation
- **Clean Code**: Modular components and organized structure

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei
- **Icons**: Lucide React
- **Type Animation**: React Type Animation

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm installed
- Git for version control

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Daniyal-arch/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Update Personal Information

1. **Hero Section** (`components/sections/Hero.tsx`):
   - Update name, title, and description
   - Modify typing animation sequences
   - Update social media links

2. **About Section** (`components/sections/About.tsx`):
   - Update bio and stats
   - Modify skills and technologies
   - Update achievements

3. **Projects Section** (`components/sections/Projects.tsx`):
   - Add your real projects
   - Replace placeholder images with actual screenshots
   - Update GitHub links and demo URLs

4. **Experience Section** (`components/sections/Experience.tsx`):
   - Add your work experience
   - Update education details
   - Add certifications

5. **Contact Section** (`components/sections/Contact.tsx`):
   - Update email address
   - Modify contact form behavior
   - Update social links

### Adding Real Screenshots

Replace placeholder images in the Projects section:

1. Add your screenshots to a `public/images` folder
2. Replace `PlaceholderImage` component usage with Next.js Image:
```tsx
import Image from 'next/image'

<Image
  src="/images/your-project.png"
  alt="Project name"
  width={800}
  height={500}
  className="rounded-lg"
/>
```

## Building for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

This creates an optimized production build with static export.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your GitHub repository
4. Vercel will auto-detect Next.js and deploy
5. Your site will be live at `https://your-project.vercel.app`

### Deploy to GitHub Pages

1. Update `next.config.js` for GitHub Pages:
```js
const nextConfig = {
  output: 'export',
  basePath: '/your-repo-name',
  images: {
    unoptimized: true,
  },
}
```

2. Build and export:
```bash
npm run build
```

3. Deploy the `out` folder to GitHub Pages:
```bash
# Install gh-pages
npm install -D gh-pages

# Add deploy script to package.json
"scripts": {
  "deploy": "gh-pages -d out"
}

# Deploy
npm run deploy
```

4. Enable GitHub Pages in repository settings (use `gh-pages` branch)

### Deploy to Netlify

1. Push code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Import your repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `out`
5. Deploy

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Section.tsx
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   └── Contact.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Globe3D.tsx
│   └── PlaceholderImage.tsx
├── public/                 # Static files
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Performance Optimization

- **Lazy Loading**: Images and components below fold are lazy loaded
- **Code Splitting**: Automatic code splitting with Next.js
- **Image Optimization**: Next.js Image component for optimal loading
- **Smooth Animations**: Hardware-accelerated CSS and Framer Motion
- **Minimal Dependencies**: Only essential packages included
- **Static Export**: Fast loading with static site generation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.

## Contact

- **GitHub**: [@Daniyal-arch](https://github.com/Daniyal-arch)
- **LinkedIn**: [Daniyal Khan](https://www.linkedin.com/in/daniyal-khan-7b80b02a6)
- **Email**: your.email@example.com

## Acknowledgments

- Design inspiration from modern portfolio trends
- Built with amazing open-source tools
- Thanks to the Next.js and React communities

---

Made with ❤️ by Daniyal Khan
