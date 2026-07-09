import React from "react"
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// ── Vazirmatn — self-hosted (Google Fonts is unreliable inside Iran) ──────────
const vazirmatn = localFont({
  src: [
    { path: './fonts/Vazirmatn-Thin.woff2',       weight: '100', style: 'normal' },
    { path: './fonts/Vazirmatn-ExtraLight.woff2', weight: '200', style: 'normal' },
    { path: './fonts/Vazirmatn-Light.woff2',      weight: '300', style: 'normal' },
    { path: './fonts/Vazirmatn-Regular.woff2',    weight: '400', style: 'normal' },
    { path: './fonts/Vazirmatn-Medium.woff2',     weight: '500', style: 'normal' },
    { path: './fonts/Vazirmatn-SemiBold.woff2',   weight: '600', style: 'normal' },
    { path: './fonts/Vazirmatn-Bold.woff2',       weight: '700', style: 'normal' },
    { path: './fonts/Vazirmatn-Black.woff2',      weight: '900', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-vazir',
  // Latin fallback so the intro wordmark / code blocks stay legible before load
  fallback: ['system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
})

export const metadata: Metadata = {
  title: 'ویرکا — دستیار صوتی هوش مصنوعی برای رستوران‌ها و کافه‌ها',
  description:
    'ویرکا با هوش مصنوعی به تماس‌های مشتریان شما پاسخ می‌دهد، سفارش می‌گیرد و به پرسش‌های رایج جواب می‌دهد؛ شبانه‌روز و به زبان فارسی طبیعی. دیگر هیچ تماسی را از دست ندهید.',
  keywords: [
    'دستیار صوتی هوش مصنوعی',
    'پاسخگویی خودکار تماس',
    'سفارش‌گیری تلفنی',
    'منشی هوشمند رستوران',
    'هوش مصنوعی برای کافه',
    'ویرکا',
  ],
  authors: [{ name: 'ویرکا' }],
  openGraph: {
    title: 'ویرکا — دستیار صوتی هوش مصنوعی برای رستوران‌ها و کافه‌ها',
    description:
      'به تماس‌ها پاسخ می‌دهد، سفارش می‌گیرد و شبانه‌روز کنار کسب‌وکار شماست — به زبان فارسی طبیعی.',
    type: 'website',
    url: 'https://virka.ir',
    siteName: 'ویرکا',
    locale: 'fa_IR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ویرکا — دستیار صوتی هوش مصنوعی برای رستوران‌ها و کافه‌ها',
    description:
      'به تماس‌ها پاسخ می‌دهد، سفارش می‌گیرد و شبانه‌روز کنار کسب‌وکار شماست — به زبان فارسی طبیعی.',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
