import type { Metadata } from "next"
import "./globals.css"
import Navbar from "../components/Navbar" // relative path (safe)

export const metadata: Metadata = {
  title: "Global Terrorism Awareness",
  description: "Learn about global terrorism, its causes, effects, and solutions.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="container mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  )
}
