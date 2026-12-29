import './globals.css'

export const metadata = {
  title: 'Little Step Portal',
  description: 'Little Step Portal — service logs and SOAP notes for Broward Early Steps therapy providers',
  icons: { icon: '/favicon.svg' },
  robots: { index: false, follow: false },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0f172a',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
