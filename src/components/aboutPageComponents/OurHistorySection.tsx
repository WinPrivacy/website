"use client"
import React from "react"
import { Box, Typography } from "@mui/material"
import { colors } from "@/theme/colors"
import Grid from "@mui/material/Grid2"

import Image from "next/image"

export const OurHistorySection = () => {
    return (
        <Box
            sx={{
                border: `1px solid ${colors.accentOrange}`,
                borderRadius: 1,
                px: { xs: 2 },
                py: { xs: 4 },
                overflow: "hidden"
            }}
            id="our-history"
        >
            <Grid container spacing={{ xs: 3, md: 6 }} alignItems="stretch">
                <Grid size={{ xs: 12, lg: 6 }} display="flex" alignItems="center" justifyContent="center">
                    <Image
                        src="/images/about-us-header.png"
                        alt="Womxn in Web3 Privacy group photo"
                        style={{ width: "100%", height: "auto", maxWidth: 700, borderRadius: 4 }}
                        width={700}
                        height={400}
                        priority
                    />
                </Grid>
                <Grid size={{ xs: 12, lg: 6 }} display="flex">
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            width: "100%"
                        }}
                    >
                        <Box>
                            <Typography variant="h4" sx={{ mb: 2 }}>
                                Our History
                            </Typography>
                            <Typography variant="body1">
                                Womxn in Web3 Privacy began as a grassroots offshoot of Web3Privacy Now - a quiet
                                rebellion with a laser focus: helping women harness cryptography and privacy tools not
                                just to protect themselves, but to move through the world with more freedom, agency, and
                                power. What started as a small groupchat between a few contributors turned into a
                                growing network of builders, researchers, and everyday users asking the same question:
                                what if privacy was designed with women in mind from the start?
                            </Typography>
                        </Box>
                        <Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end" }}>
                            <Image
                                src="/images/corner-design.svg"
                                alt="Corner design"
                                width={220}
                                height={120}
                                style={{ width: "auto", height: "auto", maxWidth: 220, maxHeight: 120 }}
                            />
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    )
}
