import React from "react"
import Box from "@mui/material/Box"
import Grid from "@mui/material/Grid2"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import Paragraf from "@/components/Paragraf"
import { PrimaryButton } from "@/components/CustomButtons"
import { colors } from "@/theme/colors"
import Link from "next/link"

const JoinCommunitySection: React.FC = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 },
            width: "100%"
        }}
    >
        <Grid container columns={12} spacing={4} direction={{ xs: "column", md: "row" }}>
            <Grid size={{ xs: 12, md: 4 }}>
                <SectionSubHeading title="Join Our Community" text="" />
            </Grid>
            <Grid
                size={{ xs: 12, md: 8 }}
                display="flex"
                flexDirection="column"
                alignItems="flex-end"
                justifyContent="center"
            >
                <Paragraf
                    title=""
                    text={
                        "We host monthly onboarding calls. This call is your invitation into the fold. Whether you're here to contribute, collaborate, or just vibe-check what we're about, our onboarding session walks you through what we do, how we work, and where you might fit in. No prerequisites, no gatekeeping - just an open call to meet the team, explore upcoming projects, and find your place in the collective. Bring your questions, your curiosity, and your camera (or not). We're building something messy, intentional, and radically supportive-and you're invited."
                    }
                />
                <Box mt={4} width="100%" display="flex" justifyContent="flex-start">
                    <Link href="https://t.me/womeninweb3privacy" target="_blank" rel="noopener noreferrer">
                        <PrimaryButton label="Join the Movement" />
                    </Link>
                </Box>
            </Grid>
        </Grid>
    </Box>
)

export default JoinCommunitySection
