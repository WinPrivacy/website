import React from "react"
import { Typography, Stack } from "@mui/material"

interface SectionHeadingProps {
    title: string
    text: string
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, text }) => (
    <Stack spacing={2}>
        <Typography variant="h3">{title}</Typography>
        <Typography variant="body1">{text}</Typography>
    </Stack>
)
