import { SectionHeading } from "../SectionHeading"
import { InitiativesCard } from "./InitiativesCard"
import Grid from "@mui/material/Grid2"
import { Box } from "@mui/material"

// Placeholder icon component
const PlaceholderIcon = () => <Box sx={{ width: 48, height: 48, bgcolor: "#222", borderRadius: 2 }} />

export const InitiativesSection = () => {
    return (
        <Box px={{ xs: 2, md: 6 }} py={6}>
            <Grid container spacing={4}>
                {/* First row: SectionHeading, Sisterhood, Scholarships */}
                <Grid size={{ xs: 12, lg: 4 }}>
                    <SectionHeading
                        title="Our initiatives"
                        text="We're building the infrastructure for a more inclusive privacy movement—through research, mentorship, funding, visibility, and training led by and for womxn."
                        link={{ href: "#", label: "Learn more link" }}
                    />
                </Grid>
                <Grid size={{ xs: 12, lg: 4 }}>
                    <InitiativesCard
                        icon={<PlaceholderIcon />}
                        title="Sisterhood"
                        text="We commission womxn-led research at the intersection of gender, cryptography, and privacy to ask the questions no one else is asking."
                    />
                </Grid>
                <Grid size={{ xs: 12, lg: 4 }}>
                    <InitiativesCard
                        icon={<PlaceholderIcon />}
                        title="Scholarships"
                        text="We fund womxn to travel, learn, speak, and build in privacy-focused spaces—removing financial barriers to participation."
                    />
                </Grid>
                {/* Second row: Research, Database, Inclusivity Training */}
                <Grid size={{ xs: 12, lg: 3 }}>
                    <InitiativesCard
                        icon={<PlaceholderIcon />}
                        title="Research"
                        text="We commission womxn-led research at the intersection of gender, cryptography, and privacy to ask the questions no one else is asking."
                    />
                </Grid>
                <Grid size={{ xs: 12, lg: 6 }}>
                    <InitiativesCard
                        icon={<PlaceholderIcon />}
                        title="Database"
                        text="Our community database helps surface and support underrepresented talent in privacy by making contributors visible, connected, and ready to be found."
                    />
                </Grid>
                <Grid size={{ xs: 12, lg: 3 }}>
                    <Box position="relative" height="100%">
                        <InitiativesCard
                            icon={<PlaceholderIcon />}
                            title="Inclusivity Training"
                            text="Grounded in research and real experience, our trainings help Web3 teams move beyond good intentions to build truly inclusive environments."
                        />
                    </Box>
                </Grid>
            </Grid>
        </Box>
    )
}
