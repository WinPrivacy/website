"use client"
import React, { useState } from "react"
import { Box, Typography, IconButton } from "@mui/material"
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import { colors } from "@/theme/colors"
import { events } from "@/components/data/events"

interface PastEvent {
    title: string
    date: string
    onArrowClick?: () => void
    link: string
}

interface PastEventsProps {
    events?: PastEvent[]
}

function getPastEvents() {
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
const pastEvents = getPastEvents()

export const PastEvents: React.FC<PastEventsProps> = ({ events = pastEvents }) => {
    const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
    const mappedEvents = events.map((event) => ({
        title: event.title,
        date: event.date,
        onArrowClick: () => window.open(event.link, "_blank")
    }))

    return (
        <Box>
            {mappedEvents.map((event, idx) => (
                <Box
                    key={idx}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        py: { xs: 1, md: 2 },
                        px: { xs: 1, md: 2 },
                        borderRadius: 1,
                        background: hoveredIdx === idx ? colors.accentOrange : "transparent",
                        transition: "background 0.2s",
                        cursor: "pointer",
                        mb: 1,
                        "&:not(:last-child)": {
                            borderBottom: `1px solid ${colors.mediumGray}`
                        }
                    }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: { md: 2 } }}>
                        <Typography
                            variant="body1"
                            sx={{
                                color: colors.lighterGray,
                                fontWeight: 700,
                                minWidth: 120
                            }}
                        >
                            {event.date}
                        </Typography>
                        <Typography
                            variant="h4"
                            sx={{
                                color: colors.lightestGray,
                                fontWeight: 700
                            }}
                        >
                            {event.title}
                        </Typography>
                    </Box>
                    <Box sx={{ width: { xs: 38, md: 48 }, display: "flex", justifyContent: "flex-end" }}>
                        <IconButton
                            onClick={event.onArrowClick}
                            sx={{
                                color: colors.lightestGray,
                                ml: 2,
                                background: colors.accentOrange,
                                borderRadius: "50%",
                                opacity: hoveredIdx === idx ? 1 : 0,
                                pointerEvents: hoveredIdx === idx ? "auto" : "none",
                                transition: "opacity 0.2s",
                                "&:hover": {
                                    background: colors.lightestGray,
                                    color: colors.accentOrange
                                }
                            }}
                        >
                            <ArrowForwardIcon />
                        </IconButton>
                    </Box>
                </Box>
            ))}
        </Box>
    )
}
