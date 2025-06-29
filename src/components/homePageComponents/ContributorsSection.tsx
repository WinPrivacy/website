"use client"
import React from "react"
import { Box } from "@mui/material"
import { SectionHeading } from "@/components/SectionHeading"
import { TertiaryButton } from "@/components/CustomButtons"
import { colors } from "@/theme/colors"
import { Contributors } from "../Contributors"
import Link from "next/link"

export const ContributorsSection: React.FC = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 }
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
            <Contributors />
        </Box>
        <Box sx={{ textAlign: "left", mt: 2 }}>
            <Link href="https://lu.ma/user/winprivacy" target="_blank" rel="noopener noreferrer">
                <TertiaryButton label="Join Next Onboarding Call" />
            </Link>
        </Box>
    </Box>
)

export default ContributorsSection
