import React from "react"
import Box from "@mui/material/Box"
import Grid from "@mui/material/Grid2"
import { SectionHeading } from "@/components/SectionHeading"
import { FundListItem } from "./FundListItem"
import { WhatWeOffer } from "./WhatWeOffer"
import { colors } from "@/theme/colors"

const fundListContent = [
    {
        title: "Privacy is Local. Support Should Be Global.",
        text: "Online communities are powerful—but there's something uniquely transformative about coming together in person to address privacy challenges shaped by local realities. That's why we're building a fund to support independent, community-led gatherings.",
        image: "/images/placeholder.png"
    },
    {
        title: "A Fund Built on Trust",
        text: "This initiative is still growing. We're fundraising from aligned sponsors who respect autonomy and won't try to steer the conversation. Every sponsor is vetted for integrity and disclosed to our community.",
        image: "/images/placeholder.png"
    },
    {
        title: "What We Support",
        text: "From skillshares on secure communication during protests to workshops on privacy tools for journalists, this fund is flexible by design. We support gatherings that reflect your local needs, not someone else's template.",
        image: "/images/placeholder.png"
    }
]

export const GlobalMeetFundSection: React.FC = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 },
            width: "100%",
            boxSizing: "border-box"
        }}
    >
        <Box
            sx={{
                flex: "0 0 30%",
                width: { xs: "100%", md: "30%" },
                mb: { xs: 4 }
            }}
        >
            <SectionHeading title="Global Meetup Fund" text="" />
        </Box>
        <Grid container spacing={{ xs: 4 }} columns={12} alignItems="stretch" direction={{ xs: "column", md: "row" }}>
            <Grid size={{ xs: 12, md: 7 }}>
                <Box display="flex" flexDirection={{ xs: "column", md: "row" }} gap={6}>
                    <Box flex={1} display="flex" flexDirection="column" gap={6}>
                        {fundListContent.map((item, idx) => (
                            <FundListItem key={idx} {...item} />
                        ))}
                    </Box>
                </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
                <WhatWeOffer />
            </Grid>
        </Grid>
    </Box>
)
