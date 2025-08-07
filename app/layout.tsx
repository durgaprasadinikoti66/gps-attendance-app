import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/components/providers/auth-provider'
import { Toaster } from '@/components/ui/toaster'
import { CameraProvider } from '@/components/providers/camera-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'GPS Attendance Tracker',
  description: 'Modern GPS-based attendance management system',
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <CameraProvider>
            {children}
            <Toaster />
          </CameraProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
