import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Daniyal Khan | Full Stack Developer & AI Engineer',
  description: 'Portfolio of Daniyal Khan - Full Stack Developer specializing in AI/ML, React, Next.js, and modern web technologies. View my projects, experience, and get in touch.',
  keywords: ['Daniyal Khan', 'Full Stack Developer', 'AI Engineer', 'Machine Learning', 'React', 'Next.js', 'Python', 'Portfolio'],
  authors: [{ name: 'Daniyal Khan' }],
  openGraph: {
    title: 'Daniyal Khan | Full Stack Developer & AI Engineer',
    description: 'Portfolio showcasing innovative projects in AI/ML, web development, and software engineering',
    url: 'https://github.com/Daniyal-arch',
    siteName: 'Daniyal Khan Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Daniyal Khan | Full Stack Developer & AI Engineer',
    description: 'Portfolio showcasing innovative projects in AI/ML, web development, and software engineering',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
