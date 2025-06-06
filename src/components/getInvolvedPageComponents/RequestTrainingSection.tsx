import React from "react"
import Box from "@mui/material/Box"
import Grid from "@mui/material/Grid2"
import { SectionHeading } from "@/components/SectionHeading"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import Paragraf from "@/components/Paragraf"
import StaticCard from "@/components/StaticCard"
import { TertiaryButton } from "@/components/CustomButtons"
import { colors } from "@/theme/colors"

export const RequestTrainingSection: React.FC = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 },
            width: "100%"
        }}
    >
        <Grid container spacing={4} direction={{ xs: "column", md: "row" }}>
            <Grid size={{ xs: 12, md: 6 }}>
                <SectionHeading title="Request Inclusivity Training" text="" />
                <Box mt={2}>
                    <TertiaryButton label="Contact for Training" />
                </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <Paragraf
                    title="Beyond Good Intentions"
                    text={
                        "Wishing for diversity isn't enough—real inclusion takes design, learning, and structural change. Our inclusivity training helps Web3 teams move from 'we didn't know' to 'we know how to do better,' using research grounded in real experiences of womxn in Web3 spaces."
                    }
                />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
                <Paragraf
                    title="Research-Driven, Community-Led"
                    text={
                        "Our trainings are shaped by current research and built by a team of inclusion experts, HR professionals, Web3 builders, and security specialists. We believe inclusion isn't just ethical—it leads to stronger, safer, and more resilient organizations."
                    }
                />
            </Grid>
        </Grid>
        <Grid container direction={{ xs: "column", md: "row" }} mt={4}>
            <Grid size={{ xs: 12, md: 4 }}>
                <SectionSubHeading
                    title="What We Offer"
                    text={
                        "We're building the infrastructure for a more inclusive privacy movement—through research, mentorship, funding, visibility, and training led by and for womxn."
                    }
                />
            </Grid>
        </Grid>
        <Grid
            container
            spacing={2}
            columns={12}
            alignContent="center"
            justifyContent="space-around"
            direction={{ xs: "column", md: "row" }}
        >
            <Grid>
                <StaticCard
                    icon="/icons/rectangle.svg"
                    title="Organizational Assessments"
                    text="We commission womxn-led research at the intersection of gender, cryptography, and privacy to ask the questions no one else is asking."
                />
            </Grid>
            <Grid>
                <StaticCard
                    icon="/icons/slash.svg"
                    title="Customized Workshops"
                    text="A peer-matching initiative that connects newcomers with experienced guides to navigate events, hackathons, and the Web3 world together."
                />
            </Grid>
            <Grid>
                <StaticCard
                    icon="/icons/circle.svg"
                    title="Policy Development"
                    text="We fund womxn to travel, learn, speak, and build in privacy-focused spaces—removing financial barriers to participation."
                />
            </Grid>
            <Grid>
                <StaticCard
                    icon="/icons/rectangle.svg"
                    title="Incident Response Training"
                    text="Our community database helps surface and support underrepresented talent in privacy by making contributors visible, connected, and ready to be found."
                />
            </Grid>
            <Grid>
                <StaticCard
                    icon="/icons/slash.svg"
                    title="Accessibility Audits"
                    text="Grounded in research and real experience, our trainings help Web3 teams move beyond good intentions to build truly inclusive environments."
                />
            </Grid>
        </Grid>
    </Box>
)
