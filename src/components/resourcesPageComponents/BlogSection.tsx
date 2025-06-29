import React from "react"
import Grid from "@mui/material/Grid2"
import { Box } from "@mui/material"
import { SectionHeading } from "../SectionHeading"
import { SectionSubHeading } from "../SectionSubHeading"
import Paragraf from "../Paragraf"
import { BlogSlider } from "./BlogSlider"
import { colors } from "@/theme/colors"

const paragraphs = [
    {
        text: "Our blog is a space for in-depth reflections, technical breakdowns, policy critiques, and personal stories about privacy. We publish work from across our community and support contributors with editing and amplification."
    },
    {
        text: "Want to write with us? Send a pitch or draft that aligns with our values here-we'll work with you to publish it (with your name or pseudonym) and share it widely. Your voice belongs in the privacy conversation."
    }
]

export const BlogSection: React.FC = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 },
            maxWidth: "100%"
        }}
        id="blog"
    >
        <Grid container spacing={4}>
            <Grid size={12}>
                <SectionHeading title="Blog" text="" />
            </Grid>
            <Grid size={{ xs: 12 }}>
                <SectionSubHeading title="Ideas That Demand Space" text="" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <Paragraf text={paragraphs[0].text} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <Paragraf text={paragraphs[1].text} />
            </Grid>
            <Grid size={12}>
                <BlogSlider />
            </Grid>
        </Grid>
    </Box>
)
