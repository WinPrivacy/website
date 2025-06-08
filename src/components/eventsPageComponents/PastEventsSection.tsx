"use client"
import React from "react"
import { Box } from "@mui/material"
import { colors } from "@/theme/colors"
import { SectionHeading } from "@/components/SectionHeading"
import { PastEvents } from "./PastEvents"

export const PastEventsSection: React.FC = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 }
        }}
    >
        <SectionHeading title="Past Events" text="" />
        <Box mt={4}>
            <PastEvents />
        </Box>
    </Box>
)
