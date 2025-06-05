import Stack from "@mui/material/Stack"
import { GetInvolvedPageHeader } from "@/components/getInvolvedPageComponents/GetInvolvedPageHeader"
import { DataBaseSection } from "@/components/getInvolvedPageComponents/DataBaseSection"
import Grid from "@mui/material/Grid2"
import { Bounties, Scholarships } from "@/components/getInvolvedPageComponents/BountiesScholarships"
import { RequestTrainingSection } from "@/components/getInvolvedPageComponents/RequestTrainingSection"

export default function GetInvolved() {
    return (
        <Stack px={{ xs: 2 }} spacing={4}>
            <GetInvolvedPageHeader />
            <DataBaseSection />
            <Grid container alignItems="stretch" columnSpacing={4}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Bounties />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Scholarships />
                </Grid>
            </Grid>
            <RequestTrainingSection />
        </Stack>
    )
}
