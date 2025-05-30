import AboutPageHeader from "@/components/aboutPageComponents/AboutPageHeader"
import OurHistory from "@/components/aboutPageComponents/OurHistory"
import ManifestoSection from "@/components/aboutPageComponents/ManifestoSection"
import Stack from "@mui/material/Stack"
import TeamContributorsSection from "@/components/aboutPageComponents/TeamContributorsSection"
import { ContactsGrassrootsSection } from "@/components/aboutPageComponents/ContactsGrassrootsSection"
export default function About() {
    return (
        <Stack spacing={4} px={{ xs: 2 }}>
            <AboutPageHeader />
            <OurHistory />
            <ManifestoSection />
            <TeamContributorsSection />
            <ContactsGrassrootsSection />
        </Stack>
    )
}
