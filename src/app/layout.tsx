import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ProductScope Prototype - Smart Fintech for Smart Students',
  description: 'Interactive prototype demonstrating ProductScope\'s core user flows for Indian college students.',
  keywords: ['fintech', 'prototype', 'students', 'financial planning', 'India', 'college', 'demo'],
  authors: [{ name: 'ProductScope Team' }],
  creator: 'ProductScope',
  publisher: 'ProductScope',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'ProductScope Prototype - Smart Fintech for Smart Students',
    description: 'Interactive prototype demonstrating ProductScope\'s core user flows for Indian college students.',
    siteName: 'ProductScope Prototype',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: false,
    follow: false,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}
