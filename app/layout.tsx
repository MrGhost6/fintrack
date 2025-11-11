import React from 'react'
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from './components/layout/Navbar'
import AuthProvider from './components/auth/AuthProvider'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'FinTrack',
  description: 'Personal finance tracker — manage budgets, transactions and get AI insights',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen text-gray-900`}> 
        {/* subtle non-black background gradient */}
        <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
          <AuthProvider>
            <Navbar />
            <main className="container mx-auto px-4 py-8">{children}</main>
          </AuthProvider>
        </div>
      </body>
    </html>
  )
}
