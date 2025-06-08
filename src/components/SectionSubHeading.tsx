"use client"
import { Typography, Box, Link as MuiLink } from "@mui/material"
import React from "react"

interface SectionHeadingProps {
    title: string
    text?: string
    link?: { href: string; label: string }
}

export const SectionSubHeading = ({ title, text, link }: SectionHeadingProps) => {
    return (
        <Box mb={text ? 4 : 0} textAlign="left">
            <Typography variant="h4" gutterBottom textAlign="left">
                {title}
            </Typography>
            {text && (
                <Typography variant="body1" gutterBottom textAlign="left" paragraph>
                    {text.split("\n").map((line, i) => (
                        <React.Fragment key={i}>
                            {line}
                            {i < text.split("\n").length - 1 && <br />}
                        </React.Fragment>
                    ))}
                </Typography>
            )}
            {link && (
                <MuiLink href={link.href} underline="hover" sx={{ fontSize: 20, mt: 4, display: "block" }}>
                    {link.label}
                </MuiLink>
            )}
        </Box>
    )
}
