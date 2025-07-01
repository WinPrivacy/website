"use client"
import React from "react"
import { Box } from "@mui/material"
import Grid from "@mui/material/Grid2"
import { SectionHeading } from "../SectionHeading"
import Paragraf from "../Paragraf"
import { colors } from "@/theme/colors"
import Image from "next/image"

const paragraphs = [
    {
        text: "The Research Hub is where we ask the questions no one else is asking - and pay women to find the answers. We believe that research shouldn't be extractive, and that the people closest to the problem are also the ones best positioned to explore solutions. That's why we commission women to lead investigations into gender-specific experiences in privacy and cryptography."
    },
    {
        text: "Our first commissioned research project dives into how UX/UI design in cryptographic tools shifts depending on the gender of the designer-and what that means for usability, accessibility, and trust. This kind of research doesn't just surface insights; it challenges norms and makes invisible dynamics visible. It asks: who is privacy designed for? And who gets left out?"
    },
    {
        text: "This is one of the most central pieces of our initiative. We're building an ongoing research program that uplifts women as investigators, not just subjects. If you're a researcher with an idea, a funder looking to support radical inquiry, or a curious observer who wants to see what's next-this is the hub."
    }
]

export const ResearchHubSection: React.FC = () => {
    return (
        <Box
            sx={{
                border: `1px solid ${colors.accentOrange}`,
                maxWidth: "100%",
                borderRadius: 1,
                px: { xs: 2 },
                py: { xs: 4 },
                display: "flex",
                flexDirection: "column",
                gap: 8
            }}
            id="research-hub"
        >
            <Grid container spacing={4} alignItems="flex-start">
                <Grid size={{ xs: 12, md: 3 }}>
                    <SectionHeading title="Research Hub" text="" />
                </Grid>
                <Grid size={{ xs: 12, md: 3 }}>
                    <Paragraf text={paragraphs[0].text} />
                </Grid>
                <Grid size={{ xs: 12, md: 3 }}>
                    <Paragraf text={paragraphs[1].text} />
                </Grid>
                <Grid size={{ xs: 12, md: 3 }}>
                    <Paragraf text={paragraphs[2].text} />
                </Grid>
            </Grid>
            <Grid container spacing={4} justifyContent="space-between" alignItems="flex-start">
                <Grid size={{ xs: 12, sm: 4 }}>
                    <Image
                        src="/images/research-hub/research-hub-1.png"
                        alt="Research placeholder"
                        width={430}
                        height={380}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block"
                        }}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                    <Image
                        src="/images/research-hub/research-hub-2.png"
                        alt="Research placeholder"
                        width={430}
                        height={380}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block"
                        }}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                    <Image
                        src="/images/research-hub/research-hub-3.png"
                        alt="Research placeholder"
                        width={430}
                        height={380}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block"
                        }}
                    />
                </Grid>
            </Grid>
        </Box>
    )
}
