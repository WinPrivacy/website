import React from "react"
import { Typography, Box } from "@mui/material"

interface ParagrafProps {
    title?: string
    text: string
}

const Paragraf: React.FC<ParagrafProps> = ({ title, text }) => (
    <Box>
        {title && (
            <Typography variant="body1" fontWeight={700} sx={{ mb: 2 }}>
                {title}
            </Typography>
        )}
        <Typography variant="body1">{text}</Typography>
    </Box>
)

export default Paragraf
