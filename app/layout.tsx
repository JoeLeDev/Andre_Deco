import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Décoration André - Événements Inoubliables | Décorateur Paris',
  description: 'Décoration d\'événements sur mesure pour vos mariages, anniversaires et célébrations. André, décorateur professionnel à Paris avec 15 ans d\'expérience. Devis gratuit.',
  keywords: 'décoration événement, mariage, anniversaire, baby shower, décorateur Paris, fleurs, événementiel',
  authors: [{ name: 'Décoration André' }],
  openGraph: {
    title: 'Décoration André - Événements Inoubliables',
    description: 'Décoration d\'événements sur mesure pour vos mariages, anniversaires et célébrations',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Décoration André',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Décoration André - Événements Inoubliables',
    description: 'Décoration d\'événements sur mesure pour vos mariages, anniversaires et célébrations',
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}

