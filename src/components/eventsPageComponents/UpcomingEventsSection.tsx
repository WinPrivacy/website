"use client"
import React from "react"
import { Box, Divider } from "@mui/material"
import { colors } from "@/theme/colors"
import { SectionHeading } from "@/components/SectionHeading"
import { UpcomingEvent } from "./UpcomingEvent"
import CircularProgress from "@mui/material/CircularProgress"
import { LumaEvent } from "@/types/luma"

interface UpcomingEventsSectionProps {
    loading: boolean
    error: string | null
    events: LumaEvent[]
}

function formatDate(dateString: string) {
    const date = new Date(dateString)
    return date.toLocaleDateString(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric"
    })
}

export const UpcomingEventsSection: React.FC<UpcomingEventsSectionProps> = ({ loading, error, events }) => {
    return (
        <Box
            sx={{
                border: `1px solid ${colors.accentOrange}`,
                borderRadius: 1,
                px: { xs: 2 },
                py: { xs: 4 }
            }}
        >
            <SectionHeading title="Upcoming" text="" />
            <Box mt={4}>
                {loading ? (
                    <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
                        <CircularProgress color="inherit" />
                    </Box>
                ) : error ? (
                    <Box color="error.main" textAlign="center">
                        {error}
                    </Box>
                ) : events.length === 0 ? (
                    <Box textAlign="center">No upcoming events.</Box>
                ) : (
                    events.map((event, idx) => (
                        <Box key={event.api_id || idx}>
                            <UpcomingEvent
                                image={event.event.cover_url}
                                title={event.event.name}
                                date={formatDate(event.start_at)}
                                description={event.description || event.event.event_type}
                                onButtonClick={() => window.open(`https://lu.ma/${event.event.url}`, "_blank")}
                            />
                            {idx < events.length - 1 && <Divider sx={{ borderColor: colors.mediumGray, my: 3 }} />}
                        </Box>
                    ))
                )}
            </Box>
        </Box>
    )
}
