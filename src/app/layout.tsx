import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { tektur, cairoPlay } from "@/theme/typography"
import ClientThemeProvider from "@/components/ClientThemeProvider"
import "./globals.css"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"]
})

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"]
})

export const metadata: Metadata = {
    title: "Women in Web3 Privacy",
    description: "Women in Web3 Privacy website"
}

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body suppressHydrationWarning className={`${tektur.className} ${cairoPlay.className} antialiased`}>
                <ClientThemeProvider>
                    <div className="flex flex-col min-h-screen px-2 bg-slate-900 text-slate-300">
                        <Header />
                        <main className="mb-auto">{children}</main>
                        <Footer />
                    </div>
                </ClientThemeProvider>
            </body>
        </html>
    )
}
