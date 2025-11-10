import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://jeniferai.com'),
  title: {
    default: 'JeniferAI - AI-Powered Executive Assistant Platform',
    template: '%s | JeniferAI'
  },
  description: 'Transform Executive Assistants into strategic powerhouses with AI-powered automation, intelligent insights, and seamless coordination. The comprehensive command center for executive operations.',
  keywords: [
    'executive assistant',
    'AI assistant',
    'executive productivity',
    'calendar management',
    'task automation',
    'executive operations',
    'EA platform',
    'AI-powered assistant',
    'executive coordination',
    'productivity software',
    'executive support',
    'business automation'
  ],
  authors: [{ name: 'JeniferAI' }],
  creator: 'JeniferAI',
  publisher: 'JeniferAI',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jeniferai.com',
    title: 'JeniferAI - AI-Powered Executive Assistant Platform',
    description: 'Transform Executive Assistants into strategic powerhouses with AI-powered automation, intelligent insights, and seamless coordination.',
    siteName: 'JeniferAI',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'JeniferAI - Executive Assistant Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JeniferAI - AI-Powered Executive Assistant Platform',
    description: 'Transform Executive Assistants into strategic powerhouses with AI-powered automation and intelligent insights.',
    images: ['/og-image.png'],
    creator: '@jeniferai',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <StructuredData />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
