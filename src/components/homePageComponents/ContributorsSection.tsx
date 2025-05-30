"use client"
import React from "react"
import { Box } from "@mui/material"
import { SectionHeading } from "@/components/SectionHeading"
import { TertiaryButton } from "@/components/CustomButtons"
import { colors } from "@/theme/colors"
import { mockContributors } from "../mockContributors"
import { Contributors } from "../Contributors"

interface Contributor {
    image: string
    name: string
    link: string
}

interface ContributorsProps {
    contributors?: Contributor[]
}

export const ContributorsSection: React.FC<ContributorsProps> = ({ contributors = mockContributors }) => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            p: { xs: 2 }
        }}
    >
        <SectionHeading title="Contributors" text="Contributors make up our community, join us today!" />
        <Box
            sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1.5,
                mt: 3,
                mb: 4
            }}
        >
            <Contributors contributors={contributors} />
        </Box>
        <Box sx={{ textAlign: "left", mt: 2 }}>
            <TertiaryButton label="Become One" />
        </Box>
    </Box>
)

export default ContributorsSection
