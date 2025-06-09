"use client"
import { Typography, Box, Link as MuiLink } from "@mui/material"
import React from "react"
import ReactMarkdown from "react-markdown"

interface SectionHeadingProps {
    title: string
    text?: string
    link?: { href: string; label: string }
}

export const SectionSubHeading = ({ title, text, link }: SectionHeadingProps) => {
    return (
        <Box mb={text ? 4 : 0} textAlign="left" boxSizing="border-box">
            <Typography variant="h4" gutterBottom textAlign="left">
                {title}
            </Typography>
            {text && (
                <Typography variant="body1" gutterBottom textAlign="left">
                    <ReactMarkdown
                        components={{
                            strong: ({ ...props }) => (
                                <Typography variant="body1" fontWeight={700} component="span">
                                    {props.children}
                                </Typography>
                            ),
                            p: ({ ...props }) => (
                                <Typography variant="body1" component="span">
                                    {props.children}
                                </Typography>
                            ),
                            br: () => <br />
                        }}
                    >
                        {text}
                    </ReactMarkdown>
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
