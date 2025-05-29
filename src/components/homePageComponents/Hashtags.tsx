"use client"
import React from "react"
import { HashtagBox } from "./HashtagBox"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Stack from "@mui/material/Stack"

const thinkAbout = [
    "Digital Determinism",
    "Surveillance Resistance",
    "Decolonizing Design",
    "Autonomy",
    "Collective Safety",
    "Power Dynamics"
]

const weMake = [
    "Toolkits",
    "Media",
    "Community",
    "Scholarships",
    "Events",
    "Content",
    "Campaigns",
    "Trainings",
    "Interventions",
    "Resources",
    "Community Infra"
]

export const Hashtags: React.FC = () => (
    <Stack spacing={1.5} px={{ xs: 2 }}>
        <Box display="flex" flexWrap="wrap" alignItems="center">
            <Typography
                variant="h5"
                sx={{
                    minWidth: 140,
                    mr: 2,
                    color: "#fff"
                }}
            >
                We think about
            </Typography>
            {thinkAbout.map((tag) => (
                <HashtagBox key={tag}>{tag}</HashtagBox>
            ))}
        </Box>
        <Box display="flex" flexWrap="wrap" alignItems="center">
            <Typography
                variant="h5"
                sx={{
                    minWidth: 140,
                    mr: 2,
                    color: "#fff"
                }}
            >
                We make
            </Typography>
            {weMake.map((tag) => (
                <HashtagBox key={tag}>{tag}</HashtagBox>
            ))}
        </Box>
    </Stack>
)
