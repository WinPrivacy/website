import type { Metadata } from "next"
import { tektur, cairoPlay } from "@/theme/typography"
import ClientThemeProvider from "@/components/ClientThemeProvider"
import "./globals.css"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Box } from "@mui/material"

export const metadata: Metadata = {
    title: "Women in Web3 Privacy",
    description: "Women in Web3 Privacy website.",
    metadataBase: new URL("https://winprivacy.org/"),
    openGraph: {
        type: "website",
        url: "https://winprivacy.org/",
        title: "Women in Web3 Privacy",
        description: "Women in Web3 Privacy website.",
        siteName: "Women in Web3 Privacy",
        images: [
            {
                url: "https://winprivacy.org/social-media.png"
            }
        ]
    },
    twitter: { card: "summary_large_image", images: "https://winprivacy.org/social-media.png" }
}

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                {/* Light mode favicon */}
                <link rel="icon" href="/icon-dark.svg" media="(prefers-color-scheme: light)" />
                {/* Dark mode favicon */}
                <link rel="icon" href="/icon.svg" media="(prefers-color-scheme: dark)" />
            </head>
            <body suppressHydrationWarning className={`${tektur.className} ${cairoPlay.className} antialiased`}>
                <ClientThemeProvider>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            minHeight: "100vh",
                            px: 2,
                            bgcolor: "#111111"
                        }}
                    >
                        <Header />
                        <main className="mb-auto">{children}</main>
                        <Footer />
                    </Box>
                </ClientThemeProvider>
            </body>
        </html>
    )
}
