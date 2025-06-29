"use client"
import Stack from "@mui/material/Stack"
import { EventsPageHeader } from "@/components/eventsPageComponents/EventsPageHeader"
import { UpcomingEventsSection } from "@/components/eventsPageComponents/UpcomingEventsSection"
import { PastEventsSection } from "@/components/eventsPageComponents/PastEventsSection"
import Grid from "@mui/material/Grid2"
import React, { useEffect, useState } from "react"
import { LumaEvent } from "@/types/luma"

export default function Events() {
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [events, setEvents] = useState<{ events_hosting: LumaEvent[]; events_past: LumaEvent[] }>({
        events_hosting: [],
        events_past: []
    })

    useEffect(() => {
        setLoading(true)
        fetch("/api/luma-events")
            .then((res) => res.json())
            .then((data) => {
                setEvents({
                    events_hosting: data.events_hosting || [],
                    events_past: data.events_past || []
                })
                setLoading(false)
            })
            .catch(() => {
                setError("Failed to load events.")
                setLoading(false)
            })
    }, [])

    return (
        <Stack spacing={4}>
            <EventsPageHeader />
            <Grid container spacing={{ xs: 2 }} alignItems="stretch">
                <Grid size={{ xs: 12, md: 4 }}></Grid>
                <Grid size={{ xs: 12, md: 8 }}>
                    <UpcomingEventsSection loading={loading} error={error} events={events.events_hosting} />
                </Grid>
                <Grid size={{ xs: 12, md: 8 }}>
                    <PastEventsSection loading={loading} error={error} events={events.events_past} />
                </Grid>
            </Grid>
        </Stack>
    )
}
