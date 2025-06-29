"use client"
import React from "react"
import { PrimaryButton } from "@/components/CustomButtons"
import { Box, Typography } from "@mui/material"
import { colors } from "@/theme/colors"
import InteractiveHero from "./InteractiveHero"
import Link from "next/link"

export default function HomePageHeader() {
    return (
        <Box
            position="relative"
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            gap={4}
            height={{ xs: "auto", md: "570px" }}
            px={{ xs: 2 }}
            padding={{ xs: 4, sm: 6, md: 8 }}
            sx={{
                border: `1px solid ${colors.accentOrange}`,
                borderRadius: 1,
                overflow: "hidden"
            }}
        >
            <Box position="absolute" top={0} left={0} width="100%" height="100%" zIndex={0}>
                <InteractiveHero />
            </Box>

            <Box position="relative" zIndex={1}>
                <Typography
                    sx={{
                        fontSize: {
                            xs: "1.5rem",
                            sm: "2rem",
                            md: "2.5rem",
                            lg: "3rem"
                        },
                        fontWeight: "bold"
                    }}
                    variant="h3"
                    align="center"
                    gutterBottom
                >
                    Privacy wasn&apos;t built with us in mind.
                    <br />
                    So we&apos;re building it ourselves.
                </Typography>

                <Typography variant="body1" align="center" gutterBottom>
                    Womxn in Web3 Privacy is a grassroots collective reclaiming
                    <br />
                    space in privacy, cryptography, and digital autonomy
                </Typography>

                <Box display="flex" justifyContent="center" mt={2}>
                    <Link href="https://t.me/womeninweb3privacy" target="_blank" rel="noopener noreferrer">
                        <PrimaryButton label="Join the Movement" />
                    </Link>
                </Box>
            </Box>
        </Box>
    )
}
