import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'David Gabriel Sembiring | AI Engineer & Software Developer',
  description: 'Exploring the boundaries between human creativity and artificial intelligence. Portfolio of David Gabriel Sembiring - Software Engineer, AI Enthusiast, and Tech Explorer.',
  keywords: ['David Gabriel Sembiring', 'AI Engineer', 'Software Developer', 'Machine Learning', 'Web Development', 'Artificial Intelligence'],
  authors: [{ name: 'David Gabriel Sembiring' }],
  openGraph: {
    title: 'David Gabriel Sembiring | AI Engineer & Software Developer',
    description: 'Exploring the boundaries between human creativity and artificial intelligence.',
    type: 'website',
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
