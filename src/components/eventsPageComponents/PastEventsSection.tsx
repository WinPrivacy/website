"use client"
import React from "react"
import { Box } from "@mui/material"
import { colors } from "@/theme/colors"
import { SectionHeading } from "@/components/SectionHeading"
import { PastEvents } from "./PastEvents"
import Link from "next/link"
import { LumaEvent } from "@/types/luma"
import { TertiaryButton } from "@/components/CustomButtons"

interface PastEventsSectionProps {
    loading: boolean
    error: string | null
    events: LumaEvent[]
}

export const PastEventsSection: React.FC<PastEventsSectionProps> = ({ loading, error, events }) => (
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
            <PastEvents loading={loading} error={error} events={events} />
        </Box>
        <Box mt={3} textAlign="left">
            <Link
                href="https://lu.ma/user/winprivacy"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: colors.accentOrange, fontWeight: 600 }}
                className="see-all-link"
            >
                <TertiaryButton label="See all" />
            </Link>
        </Box>
    </Box>
)
