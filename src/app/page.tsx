import HomePageHeader from "@/components/homePageComponents/HomePageHeader"
import { InitiativesSection } from "@/components/homePageComponents/InitiativesSection"
import { Hashtags } from "@/components/homePageComponents/Hashtags"
import Stack from "@mui/material/Stack"
import { Box } from "@mui/material"
import { colors } from "@/theme/colors"
import { Contributors } from "@/components/homePageComponents/Contributors"
import Allies from "@/components/homePageComponents/Allies"
import GetInTouch from "@/components/homePageComponents/GetInTouch"
export default function Home() {
    return (
        <Stack spacing={4} px={{ xs: 2 }}>
            <HomePageHeader />
            <Hashtags />
            <Box sx={{ border: `1px solid ${colors.accentOrange}`, borderRadius: 1 }}>
                <InitiativesSection />
            </Box>
            <Contributors />
            <Allies />
            <GetInTouch />
        </Stack>
    )
}
