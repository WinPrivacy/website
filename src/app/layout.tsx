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
    icons: { icon: "/icon.svg", apple: "/icon.svg" },
    metadataBase: new URL("https://website-kappa-eight-53.vercel.app/"),
    openGraph: {
        type: "website",
        url: "https://website-kappa-eight-53.vercel.app/",
        title: "Women in Web3 Privacy",
        description: "Women in Web3 Privacy website.",
        siteName: "Women in Web3 Privacy",
        images: [
            {
                url: "https://website-kappa-eight-53.vercel.app/social-media.png"
            }
        ]
    },
    twitter: { card: "summary_large_image", images: "https://website-kappa-eight-53.vercel.app/social-media.png" }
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
