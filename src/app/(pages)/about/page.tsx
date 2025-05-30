import Stack from "@mui/material/Stack"
import { AboutPageHeader } from "@/components/aboutPageComponents/AboutPageHeader"
import { OurHistorySection } from "@/components/aboutPageComponents/OurHistorySection"
import { ManifestoSection } from "@/components/aboutPageComponents/ManifestoSection"
import { TeamContributorsSection } from "@/components/aboutPageComponents/TeamContributorsSection"
import { ContactsGrassrootsSection } from "@/components/aboutPageComponents/ContactsGrassrootsSection"

export default function About() {
    return (
        <Stack spacing={4} px={{ xs: 2 }}>
            <AboutPageHeader />
            <OurHistorySection />
            <ManifestoSection />
            <TeamContributorsSection />
            <ContactsGrassrootsSection />
        </Stack>
    )
}
