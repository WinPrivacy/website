import Stack from "@mui/material/Stack"
import Grid from "@mui/material/Grid2"
import { Box } from "@mui/material"
import { CommunityPageHeader } from "@/components/communityPageComponents/CommunityPageHeader"
import JoinCommunitySection from "@/components/communityPageComponents/JoinCommunitySection"
import { MonthlyCallsSection } from "@/components/communityPageComponents/MonthlyCallsSection"
import { SisterhoodInitiativesSection } from "@/components/communityPageComponents/SisterhoodInitiativesSection"
import { SafeEventsInitiativeSection } from "@/components/communityPageComponents/SafeEventsInitiativeSection"
import { HelpLineSection } from "@/components/communityPageComponents/HelpLineSection"
export default function Community() {
    return (
        <Stack spacing={4}>
            <CommunityPageHeader />
            <Box width="100%">
                <Grid container alignItems="stretch" columnSpacing={4}>
                    <Grid size={{ xs: 12, md: 4 }}></Grid>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <JoinCommunitySection />
                    </Grid>
                </Grid>
            </Box>
            <MonthlyCallsSection />
            <SisterhoodInitiativesSection />
            <SafeEventsInitiativeSection />
            <HelpLineSection />
        </Stack>
    )
}
