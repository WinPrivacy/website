"use client"
import React from "react"
import { Box, Divider } from "@mui/material"
import { colors } from "@/theme/colors"
import { SectionHeading } from "@/components/SectionHeading"
import { UpcomingEvent } from "./UpcomingEvent"
import { events } from "@/components/data/events"

interface Event {
    image: string
    title: string
    date: string
    description: string
    buttonLabel: string
    onButtonClick?: () => void
    highlight?: boolean
}

interface UpcomingEventsSectionProps {
    events?: Event[]
}

function getUpcomingEvents() {
    const today = new Date()
    return events.filter((event) => {
        const [day, monthStr, year] = event.date.split(" ")
        const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].indexOf(
            monthStr
        )
        const eventDate = new Date(Number(year), month, Number(day))
        return eventDate >= new Date(today.getFullYear(), today.getMonth(), today.getDate())
    })
}

const upcomingEvents = getUpcomingEvents()

export const UpcomingEventsSection: React.FC<UpcomingEventsSectionProps> = ({ events = upcomingEvents }) => (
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
            {events.map((event, idx) => (
                <Box key={idx}>
                    <UpcomingEvent {...event} />
                    {idx < events.length - 1 && <Divider sx={{ borderColor: colors.mediumGray, my: 3 }} />}
                </Box>
            ))}
        </Box>
    </Box>
)
