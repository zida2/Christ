import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Motion Designer | Visual Experience Creator',
  description: 'Between technology and imagination, I create visual experiences.',
  keywords: ['motion design', '3D animation', 'visual effects', 'creative studio'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-cyber-dark text-white antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  )
}
