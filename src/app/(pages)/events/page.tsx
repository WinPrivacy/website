import Stack from "@mui/material/Stack"
import { EventsPageHeader } from "@/components/eventsPageComponents/EventsPageHeader"
import { UpcomingEventsSection } from "@/components/eventsPageComponents/UpcomingEventsSection"
import { PastEventsSection } from "@/components/eventsPageComponents/PastEventsSection"
import Grid from "@mui/material/Grid2"
import { Box } from "@mui/material"

export default function Events() {
    return (
        <Stack px={{ xs: 2 }} spacing={4}>
            <EventsPageHeader />
            <Grid container spacing={{ xs: 2 }} alignItems="stretch">
                <Grid size={{ xs: 12, md: 4 }}></Grid>
                <Grid size={{ xs: 12, md: 8 }}>
                    <UpcomingEventsSection />
                </Grid>
                <Grid size={{ xs: 12, md: 8 }}>
                    <PastEventsSection />
                </Grid>
            </Grid>
        </Stack>
    )
}
