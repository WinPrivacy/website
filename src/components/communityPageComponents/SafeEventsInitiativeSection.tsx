import React from "react"
import Box from "@mui/material/Box"
import Grid from "@mui/material/Grid2"
import { SectionHeading } from "@/components/SectionHeading"
import { FundListItem } from "./FundListItem"
import { WhatWeOffer } from "./WhatWeOffer"
import { colors } from "@/theme/colors"

const fundListContent = [
    {
        title: "Making Safety Standard at web3 Events",
        text: "We believe care is infrastructure. The Safe Events Initiative is a modular system that layers consent, inclusion, and accountability onto existing gatherings - from hackathons to conferences.",
        image: "/images/safe-events-initiative/safety-standard.png"
    },
    {
        title: "Privacy is Local. Safety Should Be Structured.",
        text: "Online communities are powerful, but when we meet in person, power dynamics surface. This initiative supports community-led events by embedding safety protocols rooted in local realities, not one-size-fits-all checklists.",
        image: "/images/safe-events-initiative/privacy-local.png"
    },
    {
        title: "Built on Trust, Not Control",
        text: "We partner only with aligned sponsors who respect community autonomy. No top-down agendas, no performative optics. Every partnership is vetted for integrity and transparency.",
        image: "/images/safe-events-initiative/trust-not-control.png"
    }
]

export const SafeEventsInitiativeSection: React.FC = () => (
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
            <SectionHeading title="Safe Events Initiative" text="" />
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
