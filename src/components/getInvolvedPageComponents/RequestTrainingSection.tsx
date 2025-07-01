import React from "react"
import Box from "@mui/material/Box"
import Grid from "@mui/material/Grid2"
import { SectionHeading } from "@/components/SectionHeading"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import Paragraf from "@/components/Paragraf"
import StaticCard from "@/components/StaticCard"
import { TertiaryButton } from "@/components/CustomButtons"
import { colors } from "@/theme/colors"

export const RequestTrainingSection: React.FC = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 },
            width: "100%"
        }}
    >
        <Grid container spacing={4} direction={{ xs: "column", md: "row" }}>
            <Grid size={{ xs: 12, md: 6 }}>
                <SectionHeading title="Request Inclusivity Training" text="" />
                <Box
                    sx={{
                        color: colors.accentOrange,
                        fontWeight: 700,
                        fontSize: "20px",
                        fontFamily: "Cairo Play, sans-serif",
                        display: "inline-block",
                        mt: 2
                    }}
                >
                    Coming soon
                </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <Paragraf
                    title="Beyond Good Intentions"
                    text={
                        "Wishing for diversity isn't enough-real inclusion takes design, learning, and structural change. Our inclusivity training helps Web3 teams move from 'we didn't know' to 'we know how to do better,' using research grounded in real experiences of womxn in Web3 spaces."
                    }
                />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <Paragraf
                    title="Research-Driven, Community-Led"
                    text={
                        "Our trainings are shaped by current research and built by a team of inclusion experts, HR professionals, Web3 builders, and security specialists. We believe inclusion isn't just ethical-it leads to stronger, safer, and more resilient organizations."
                    }
                />
            </Grid>
        </Grid>
    </Box>
)
