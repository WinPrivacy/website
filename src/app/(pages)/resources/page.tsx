import Stack from "@mui/material/Stack"
import { ResourcesPageHeader } from "@/components/resourcesPageComponents/ResourcesPageHeader"
import { ResearchHubSection } from "@/components/resourcesPageComponents/ResearchHubSection"
import { BlogSection } from "@/components/resourcesPageComponents/BlogSection"
import { PrivacyToolsEducationSection } from "@/components/resourcesPageComponents/PrivacyToolsEducationSection"

export default function Resources() {
    return (
        <Stack spacing={4}>
            <ResourcesPageHeader />
            <ResearchHubSection />
            <BlogSection />
            <PrivacyToolsEducationSection />
        </Stack>
    )
}
