import { SectionSubHeading } from "../SectionSubHeading"
import { InitiativesCard } from "./InitiativesCard"
import Grid from "@mui/material/Grid2"
import { Box } from "@mui/material"

// Placeholder icon component

export const InitiativesSection = () => {
    return (
        <Box py={6} px={{ xs: 2 }}>
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, lg: 4 }}>
                    <SectionSubHeading
                        title="Our initiatives"
                        text="We're building the infrastructure for a more inclusive privacy movement-through research, mentorship, funding, visibility, and training led by and for womxn."
                        link={{ href: "/getInvolved", label: "Learn more" }}
                    />
                </Grid>
                <Grid size={{ xs: 12, lg: 4 }}>
                    <InitiativesCard
                        icon="/icons/sisterhood.svg"
                        title="Sisterhood"
                        text="We commission womxn-led research at the intersection of gender, cryptography, and privacy to ask the questions no one else is asking."
                        href="/community#sisterhood"
                    />
                </Grid>
                <Grid size={{ xs: 12, lg: 4 }}>
                    <InitiativesCard
                        icon={"/icons/scholarships.svg"}
                        title="Scholarships"
                        text="We fund womxn to travel, learn, speak, and build in privacy-focused spaces-removing financial barriers to participation."
                        href="/getInvolved#scholarships"
                    />
                </Grid>
                {/* Second row: Research, Database, Inclusivity Training */}
                <Grid size={{ xs: 12, lg: 3 }}>
                    <InitiativesCard
                        icon={"/icons/research.svg"}
                        title="Research"
                        text="We commission womxn-led research at the intersection of gender, cryptography, and privacy to ask the questions no one else is asking."
                        href="/getInvolved#bounties"
                    />
                </Grid>
                <Grid size={{ xs: 12, lg: 6 }}>
                    <InitiativesCard
                        icon={"/icons/databases.svg"}
                        title="Database"
                        text="Our community database helps surface and support underrepresented talent in privacy by making contributors visible, connected, and ready to be found."
                        href="/getInvolved#database"
                    />
                </Grid>
                <Grid size={{ xs: 12, lg: 3 }}>
                    <Box position="relative" height="100%">
                        <InitiativesCard
                            icon={"/icons/events-icon.svg"}
                            title="Inclusivity Training"
                            text="Grounded in research and real experience, our trainings help Web3 teams move beyond good intentions to build truly inclusive environments."
                            href="/getInvolved#inclusivity-training"
                        />
                    </Box>
                </Grid>
            </Grid>
        </Box>
    )
}
