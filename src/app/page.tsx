import HomePageHeader from "@/components/homePageComponents/HomePageHeader"
import { InitiativesSection } from "@/components/homePageComponents/InitiativesSection"
import { Hashtags } from "@/components/homePageComponents/HashtagsSection"
import Stack from "@mui/material/Stack"
import { Box } from "@mui/material"
import { colors } from "@/theme/colors"
import { ContributorsSection } from "@/components/homePageComponents/ContributorsSection"
import AlliesSection from "@/components/homePageComponents/AlliesSection"
import GetInTouchSection from "@/components/homePageComponents/GetInTouchSection"
export default function Home() {
    return (
        <Stack spacing={4} px={{ xs: 2 }}>
            <HomePageHeader />
            <Hashtags />
            <Box sx={{ border: `1px solid ${colors.accentOrange}`, borderRadius: 1 }}>
                <InitiativesSection />
            </Box>
            <ContributorsSection />
            <AlliesSection />
            <GetInTouchSection />
        </Stack>
    )
}
