# Customization Guide

This guide will help you customize the portfolio with your information.

## Priority 1: Essential Information

### 1. Update Personal Details

**File: `components/sections/Hero.tsx`**

```tsx
// Line 27-28: Update your name
<span className="gradient-text">Your Name Here</span>

// Line 31-42: Update typing animation with your roles
<TypeAnimation
  sequence={[
    'Your Role 1',
    2000,
    'Your Role 2',
    2000,
    'Your Role 3',
    2000,
  ]}
  // ...
/>

// Line 47-52: Update description
<motion.p>
  Your personalized description here...
</motion.p>

// Line 70-72: Update social links
{ icon: Github, href: 'https://github.com/YOUR_USERNAME', label: 'GitHub' },
{ icon: Linkedin, href: 'https://linkedin.com/in/YOUR_PROFILE', label: 'LinkedIn' },
{ icon: Mail, href: '#contact', label: 'Email' },
```

---

### 2. Update About Section

**File: `components/sections/About.tsx`**

```tsx
// Line 62-72: Update bio
<p className="text-gray-300 text-lg leading-relaxed mb-6">
  Your bio paragraph 1...
</p>
<p className="text-gray-400 text-lg leading-relaxed">
  Your bio paragraph 2...
</p>

// Line 76-79: Update stats
const stats = [
  { value: 'XX+', label: 'Projects Completed' },
  { value: 'X+', label: 'Years Experience' },
  { value: 'XX+', label: 'Technologies' },
  { value: '100%', label: 'Client Satisfaction' },
]

// Line 11-58: Update skills
const skills = [
  {
    icon: Code2,
    category: 'Frontend',
    items: ['Your', 'Frontend', 'Skills'],
    color: 'from-blue-500 to-cyan-500',
  },
  // ... add more skill categories
]
```

---

### 3. Update Projects

**File: `components/sections/Projects.tsx`**

Replace the entire `projects` array (lines 11-59) with your projects:

```tsx
const projects = [
  {
    title: 'Your Project Name',
    description: 'Detailed description of what your project does and the problem it solves.',
    image: 'Project Screenshot Description',
    tags: ['Tech1', 'Tech2', 'Tech3'],
    icon: YourIcon, // Import from lucide-react
    github: 'https://github.com/YOUR_USERNAME/project',
    demo: 'https://your-project-demo.com',
    featured: true,
    gradient: 'from-blue-500 to-cyan-500',
  },
  // Add more projects...
]
```

**To use real screenshots instead of placeholders:**

1. Add images to `public/images/` folder
2. Replace `PlaceholderImage` component:
```tsx
import Image from 'next/image'

// Replace this:
<PlaceholderImage text={project.image} />

// With this:
<Image
  src="/images/your-project.png"
  alt={project.title}
  width={800}
  height={500}
  className="rounded-lg"
/>
```

---

### 4. Update Experience

**File: `components/sections/Experience.tsx`**

Replace the `experiences` array (lines 9-63) with your experience:

```tsx
const experiences = [
  {
    type: 'work', // or 'education', 'certification'
    icon: Briefcase, // or GraduationCap, Award, Code
    title: 'Your Job Title',
    organization: 'Company Name',
    period: '2023 - Present',
    description: 'What you did in this role...',
    achievements: [
      'Achievement 1',
      'Achievement 2',
      'Achievement 3',
    ],
    color: 'from-blue-500 to-cyan-500',
  },
  // Add more experiences...
]
```

---

### 5. Update Contact Information

**File: `components/sections/Contact.tsx`**

```tsx
// Line 16: Update form submission email
const mailtoLink = `mailto:YOUR_EMAIL@example.com?subject=...`

// Line 23-43: Update contact info
const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'your.email@example.com',
    href: 'mailto:your.email@example.com',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: '@YOUR_USERNAME',
    href: 'https://github.com/YOUR_USERNAME',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Your Name',
    href: 'https://linkedin.com/in/YOUR_PROFILE',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Your Location / Remote',
    href: null,
  },
]
```

---

### 6. Update Footer

**File: `components/Footer.tsx`**

```tsx
// Line 11-13: Update social links
const socialLinks = [
  { icon: Github, href: 'https://github.com/YOUR_USERNAME', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/YOUR_PROFILE', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:YOUR_EMAIL@example.com', label: 'Email' },
]
```

---

### 7. Update SEO Metadata

**File: `app/layout.tsx`**

```tsx
export const metadata: Metadata = {
  title: 'Your Name | Your Title',
  description: 'Your custom description...',
  keywords: ['Your', 'Keywords', 'Here'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Your Name | Your Title',
    description: 'Your description...',
    url: 'https://your-website.com',
    siteName: 'Your Name Portfolio',
    // ... update other fields
  },
}
```

---

## Priority 2: Styling Customization

### Update Colors

**File: `tailwind.config.ts`**

```ts
colors: {
  primary: '#3b82f6',    // Change primary color
  secondary: '#8b5cf6',  // Change secondary color
  accent: '#06b6d4',     // Change accent color
  dark: {
    100: '#1e293b',
    200: '#0f172a',
    300: '#0d1117',
  }
}
```

### Update Animations

**File: `tailwind.config.ts`**

Modify animation timings and effects in the `keyframes` section.

---

## Priority 3: Advanced Customization

### Add Blog Section

Create `components/sections/Blog.tsx`:

```tsx
'use client'

import React from 'react'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'

export const Blog = () => {
  const posts = [
    {
      title: 'Blog Post Title',
      excerpt: 'Short description...',
      date: '2024-01-01',
      link: '/blog/post-slug',
    },
  ]

  return (
    <Section id="blog" title="Blog" subtitle="Thoughts and tutorials">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post, index) => (
          <Card key={index}>
            <h3 className="text-xl font-bold mb-2">{post.title}</h3>
            <p className="text-gray-400 mb-4">{post.excerpt}</p>
            <a href={post.link} className="text-primary hover:underline">
              Read More →
            </a>
          </Card>
        ))}
      </div>
    </Section>
  )
}
```

Then add to `app/page.tsx`:

```tsx
import { Blog } from '@/components/sections/Blog'

export default function Home() {
  return (
    <main>
      {/* ... other sections */}
      <Blog />
      {/* ... */}
    </main>
  )
}
```

---

### Add Testimonials

Create `components/sections/Testimonials.tsx`:

```tsx
'use client'

import React from 'react'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'
import { Quote } from 'lucide-react'

export const Testimonials = () => {
  const testimonials = [
    {
      name: 'Client Name',
      role: 'CEO at Company',
      text: 'Testimonial text here...',
      avatar: '/images/avatar.jpg',
    },
  ]

  return (
    <Section id="testimonials" title="Testimonials" subtitle="What clients say">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((testimonial, index) => (
          <Card key={index}>
            <Quote className="text-primary mb-4" size={32} />
            <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
              <div>
                <div className="font-bold text-white">{testimonial.name}</div>
                <div className="text-sm text-gray-400">{testimonial.role}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
```

---

### Modify the 3D Globe

**File: `components/Globe3D.tsx`**

Change colors, size, rotation speed:

```tsx
// Change globe color
<meshStandardMaterial
  color="#YOUR_COLOR"  // Change this
  wireframe
  emissive="#YOUR_GLOW_COLOR"  // And this
  emissiveIntensity={0.2}
/>

// Change rotation speed (line 12)
meshRef.current.rotation.y += 0.005  // Increase for faster rotation

// Change auto-rotate speed (line 48)
<OrbitControls
  autoRotateSpeed={1.0}  // Change this value
/>
```

---

## Testing Your Changes

After making changes:

1. **Start dev server**: `npm run dev`
2. **Check browser console** for errors
3. **Test on mobile** using browser dev tools
4. **Test all links** and buttons
5. **Check responsive design** at different breakpoints
6. **Verify animations** are smooth

---

## Common Issues

**Colors not updating:**
- Clear `.next` folder: `rm -rf .next`
- Restart dev server

**Images not showing:**
- Check file paths are correct
- Ensure images are in `public` folder
- Verify image extensions (.png, .jpg, etc.)

**TypeScript errors:**
- Run `npm run lint` to see all errors
- Fix type mismatches
- Add `// @ts-ignore` only as last resort

---

## Need More Help?

Check the following files for examples:
- All components in `components/` folder
- Tailwind utilities in `app/globals.css`
- Configuration in `tailwind.config.ts`

---

Happy customizing! 🎨
