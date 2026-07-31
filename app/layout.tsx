import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Gilchrist Compaoré | Vidéaste & Créateur de Spots Publicitaires',
  description: 'Montage vidéo professionnel, spots publicitaires, vidéos corporate à Ouagadougou. Services disponibles à distance.',
  keywords: ['montage vidéo', 'spot publicitaire', 'vidéaste ouagadougou', 'production vidéo', 'burkina faso'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-cyber-dark text-white antialiased overflow-x-hidden`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
