import './globals.css'
import AuthSessionProvider from './components/SessionProvider'
import NavBar from './components/NavBar'
import { NotificationProvider } from './components/NotificationContext'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog App',
  description: 'A simple blog application built with Next.js and TypeScript',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <AuthSessionProvider>
          <NotificationProvider>
            <NavBar />
            {children}
          </NotificationProvider>
        </AuthSessionProvider>
      </body>
    </html>
  )
}