"use client"
import React, { useState } from "react"
import { Box, Typography, IconButton } from "@mui/material"
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import { colors } from "@/theme/colors"
import CircularProgress from "@mui/material/CircularProgress"
import { LumaEvent } from "@/types/luma"

interface PastEventsProps {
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

export const PastEvents: React.FC<PastEventsProps> = ({ loading, error, events }) => {
    const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

    return (
        <Box>
            {loading ? (
                <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
                    <CircularProgress color="inherit" />
                </Box>
            ) : error ? (
                <Box color="error.main" textAlign="center">
                    {error}
                </Box>
            ) : events.length === 0 ? (
                <Box textAlign="center">No past events.</Box>
            ) : (
                events.map((event, idx) => (
                    <Box
                        key={event.api_id || idx}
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
                            },
                            "&:hover": {
                                background: colors.accentOrange,
                                boxShadow: "0 2px 8px 0 rgba(0,0,0,0.04)"
                            }
                        }}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                        onClick={() => window.open(`https://lu.ma/${event.event.url}`, "_blank")}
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
                                {formatDate(event.start_at)}
                            </Typography>
                            <Typography
                                variant="h4"
                                sx={{
                                    color: colors.lightestGray,
                                    fontWeight: 700
                                }}
                            >
                                {event.event.name}
                            </Typography>
                        </Box>
                        <Box sx={{ width: { xs: 38, md: 48 }, display: "flex", justifyContent: "flex-end" }}>
                            <IconButton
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
                ))
            )}
        </Box>
    )
}
