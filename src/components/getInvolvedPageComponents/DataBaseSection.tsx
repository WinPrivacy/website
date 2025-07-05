import React from "react"
import { Box } from "@mui/material"
import { colors } from "@/theme/colors"
import Paragraf from "@/components/Paragraf"
import { SecondaryButton } from "@/components/CustomButtons"
import Grid from "@mui/material/Grid2"
import { SectionSubHeading } from "../SectionSubHeading"
import Link from "next/link"

export const DataBaseSection: React.FC = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 }
        }}
        id="database"
    >
        <SectionSubHeading title="Join Our Database" text="" />
        <Grid container alignItems="stretch" columnSpacing={4}>
            <Grid size={{ xs: 12, md: 4 }}>
                <Paragraf
                    title="Join Our Database"
                    text="Visibility is power-when you control it. Our database lets you choose how, when, and to whom your expertise is visible, helping dismantle the tired excuse that diverse voices 'just couldn't be found.'"
                />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <Paragraf
                    title="Speaker Profiles"
                    text="Whether you want to be fully public or semi-private, our speaker listings connect you with conferences, meetups, and media committed to meaningful representation-not tokenism. You decide your visibility and comfort level."
                />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <Paragraf
                    title="Skills Exchange"
                    text="Need help or want to offer it? Our 'Looking for Help' and 'I Can Help With' tags match community members for mutual support-technical, strategic, or emotional. It's all built on reciprocity, not extraction."
                />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }} marginTop={4}>
                <Link href="https://tally.so/r/3xv8py" target="_blank" rel="noopener noreferrer">
                    <SecondaryButton label="Join now" fullWidth />
                </Link>
            </Grid>
        </Grid>
    </Box>
)
