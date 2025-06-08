import React from "react"
import Box from "@mui/material/Box"
import Grid from "@mui/material/Grid2"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import { CircleText } from "./CircleText"
import Image from "next/image"

const circleData = [
    {
        text: "**Core Contributors** actively lead initiatives, organize events, and drive our direction."
    },
    {
        text: "**Members** participate in events, offer feedback, amplify our work, and keep our ecosystem alive."
    },
    {
        text: "**Allies** support from adjacent spaces, connecting us to resources, advocating, and expanding our reach."
    }
]

export const CommunityStructure: React.FC = () => (
    <Box sx={{ position: "relative", width: "100%", background: "#111", py: { xs: 8, md: 10 } }}>
        {/* Background SVG line */}
        <Box
            sx={{
                display: { xs: "none", md: "block" },
                position: "absolute",
                top: 120,
                left: 0,
                width: "100%",
                height: 400,
                zIndex: 0,
                pointerEvents: "none"
            }}
        >
            <Image src="/icons/elipse-line.svg" alt="line" fill style={{ objectFit: "contain" }} />
        </Box>
        <Box sx={{ position: "relative", zIndex: 1, maxWidth: 1600, mx: "auto" }}>
            <SectionSubHeading
                title="Our Community Structure"
                text={"We value all forms of engagement-each one crucial to our collective:"}
            />
            <Grid
                container
                columns={12}
                spacing={{ xs: 4, md: 0 }}
                justifyContent="center"
                alignItems="flex-start"
                sx={{ mt: 8 }}
            >
                {circleData.map((item, idx) => (
                    <Grid key={idx} size={{ xs: 12, md: 4 }} display="flex" justifyContent="center">
                        <CircleText text={item.text} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    </Box>
)
