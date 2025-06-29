"use client"
import React from "react"
import { Box } from "@mui/material"
import { colors } from "@/theme/colors"
import { SectionHeading } from "@/components/SectionHeading"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import { CoreContributors } from "./CoreContributors"
import { SecondaryButton } from "@/components/CustomButtons"
import { Contributors } from "../Contributors"
import Grid from "@mui/material/Grid2"
import Link from "next/link"

export const TeamContributorsSection = () => {
    return (
        <Box
            sx={{
                border: `1px solid ${colors.accentOrange}`,
                borderRadius: 1,
                px: { xs: 2 },
                py: { xs: 4 },
                overflow: "hidden"
            }}
            id="team-contributors"
        >
            <SectionHeading title="Team & Contributors" text="" />
            <Grid container mt={4}>
                <Grid size={{ xs: 12, md: 5 }}>
                    <SectionSubHeading
                        title="Core Team"
                        text="Meet our core team who actively lead initiatives, organize events, and drive our direction."
                    />
                </Grid>
            </Grid>
            <CoreContributors />
            <Grid container mt={10}>
                <Grid size={{ xs: 12, md: 5 }}>
                    <SectionSubHeading
                        title="60+ Contributors"
                        text="Contributors participate in events, offer feedback, amplify our work, and keep our ecosystem alive. Join us today!"
                    />
                </Grid>
            </Grid>
            <Contributors />

            <Box mt={4}>
                <Link href="https://lu.ma/user/winprivacy" target="_blank" rel="noopener noreferrer">
                    <SecondaryButton label="Become a contributor" />
                </Link>
            </Box>
        </Box>
    )
}
