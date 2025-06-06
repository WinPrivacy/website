import Stack from "@mui/material/Stack"
import { ResourcesPageHeader } from "@/components/resourcesPageComponents/ResourcesPageHeader"
import { ResearchHubSection } from "@/components/resourcesPageComponents/ResearchHubSection"
import { BlogSection } from "@/components/resourcesPageComponents/BlogSection"
import { EducationalMaterialsSection } from "@/components/resourcesPageComponents/EducationalMaterialsSection"
import { PrivacyToolsSection } from "@/components/resourcesPageComponents/PrivacyToolsSection"
export default function Resources() {
    return (
        <Stack spacing={4}>
            <ResourcesPageHeader />
            <ResearchHubSection />
            <BlogSection />
            <EducationalMaterialsSection />
            <PrivacyToolsSection />
        </Stack>
    )
}
