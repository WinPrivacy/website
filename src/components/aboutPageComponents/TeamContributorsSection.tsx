"use client"
import React from "react"
import { Box } from "@mui/material"
import { colors } from "@/theme/colors"
import { SectionHeading } from "@/components/SectionHeading"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import { CoreContributors } from "./CoreContributors"
import { SecondaryButton } from "@/components/CustomButtons"
import { Contributors } from "../Contributors"
import { mockContributors } from "../mockContributors"
import Grid from "@mui/material/Grid2"

export default function TeamContributorsSection() {
    return (
        <Box
            sx={{
                border: `1px solid ${colors.accentOrange}`,
                borderRadius: 1,
                p: { xs: 2, md: 4 },
                overflow: "hidden"
            }}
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
            <Contributors contributors={mockContributors} />

            <Box mt={4}>
                <SecondaryButton label="Become a contributor" />
            </Box>
        </Box>
    )
}
