import Stack from "@mui/material/Stack"
import { EventsPageHeader } from "@/components/eventsPageComponents/eventsPageHeader"
import { UpcomingEventsSection } from "@/components/eventsPageComponents/UpcomingEventsSection"
import { PastEventsSection } from "@/components/eventsPageComponents/PastEventsSection"
import Grid from "@mui/material/Grid2"
import { Box } from "@mui/material"

export default function Events() {
    return (
        <Stack spacing={4} px={{ xs: 2 }}>
            <EventsPageHeader />
            <Box width="100%">
                <Grid container spacing={{ xs: 2, md: 4 }} alignItems="stretch">
                    <Grid size={{ xs: 12, md: 4 }}></Grid>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <UpcomingEventsSection />
                    </Grid>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <PastEventsSection />
                    </Grid>
                </Grid>
            </Box>
        </Stack>
    )
}
