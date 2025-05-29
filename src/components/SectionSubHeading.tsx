"use client"
import { Typography, Box, Link as MuiLink } from "@mui/material"

interface SectionHeadingProps {
    title: string
    text: string
    link?: { href: string; label: string }
}

export const SectionSubHeading = ({ title, text, link }: SectionHeadingProps) => {
    return (
        <Box mb={4} textAlign="left">
            <Typography variant="h4" gutterBottom textAlign="left">
                {title}
            </Typography>
            <Typography variant="body1" gutterBottom textAlign="left">
                {text}
            </Typography>
            {link && (
                <MuiLink href={link.href} underline="hover" sx={{ fontSize: 20, mt: 4, display: "block" }}>
                    {link.label}
                </MuiLink>
            )}
        </Box>
    )
}
