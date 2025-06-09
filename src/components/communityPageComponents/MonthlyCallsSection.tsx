import React from "react"
import Box from "@mui/material/Box"
import Grid from "@mui/material/Grid2"
import { SectionHeading } from "@/components/SectionHeading"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import { IdeasMeetAction } from "./IdeasMeetAction"
import { CommunityStructure } from "./CommunityStructure"
import { colors } from "@/theme/colors"

export const MonthlyCallsSection: React.FC = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            p: { xs: 2 },
            width: "100%",
            boxSizing: "border-box"
        }}
    >
        <Grid container spacing={{ xs: 4, md: 6 }} direction="column">
            <Grid>
                <SectionHeading title="Monthly Calls" text="" />
            </Grid>
            <Grid>
                <IdeasMeetAction />
            </Grid>
            <Grid>
                <CommunityStructure />
            </Grid>
            <Grid container spacing={4} columns={12} boxSizing="border-box">
                <Grid size={{ xs: 12, md: 6 }}>
                    <SectionSubHeading
                        title="What Happens During Our Calls"
                        text={
                            "The first half is all about celebration: uplifting womxn-led tools, research, and wins that deserve the spotlight. The second half gets strategic – updates, event planning, and shared decision-making. There's always space for open dialogue, where anyone can bring forward questions, concerns, or fresh ideas."
                        }
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <SectionSubHeading
                        title="Our Philosophy"
                        text={
                            "We've chosen intentionality over scale. Instead of growing fast, we grow deep-building a space where vulnerability is welcomed, disagreement is generative, and privacy is practiced as a collective right."
                        }
                    />
                </Grid>
            </Grid>
        </Grid>
    </Box>
)
