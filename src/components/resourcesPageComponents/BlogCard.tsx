"use client"
import React from "react"
import { Box, Typography } from "@mui/material"
import Image from "next/image"
import Link from "next/link"

interface BlogCardProps {
    image: string
    title: string
    subtitle: string
    date: string
    url: string
    disabled?: boolean
}

export const BlogCard: React.FC<BlogCardProps> = ({ image, title, subtitle, date, url, disabled }) => {
    const cardContent = (
        <Box
            sx={{
                width: 288,
                height: 332,
                border: "1px solid",
                borderColor: disabled ? "#333" : "#222",
                borderRadius: 1,
                background: "#222",
                color: disabled ? "#555" : "#fff",
                overflow: "hidden",
                cursor: disabled ? "not-allowed" : "pointer",
                transition: "border-color 0.2s, box-shadow 0.2s, background 0.2s",
                boxShadow: disabled ? "none" : "0 0 0 0 transparent",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                ...(!disabled && {
                    "&:hover": {
                        borderColor: "#ffffff",
                        background: "#232323"
                    }
                })
            }}
        >
            <Box
                sx={{
                    width: 264,
                    height: 148,
                    mx: "auto",
                    mt: 2,
                    borderRadius: 1,
                    overflow: "hidden"
                }}
            >
                <Image
                    src={image}
                    alt={title}
                    width={264}
                    height={148}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        filter: disabled ? "grayscale(1) brightness(0.5)" : "none"
                    }}
                />
            </Box>
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column", px: 2, pt: 2 }}>
                <Typography
                    variant="subtitle1"
                    fontWeight={700}
                    sx={{ color: disabled ? "#555" : "#fff", mb: 1, lineHeight: 1.2 }}
                >
                    {title}
                </Typography>
                <Typography variant="body2" sx={{ color: disabled ? "#555" : "#ccc", mb: 2 }}>
                    {subtitle}
                </Typography>
                <Box sx={{ flexGrow: 1 }} />
                <Typography variant="body2" sx={{ color: disabled ? "#555" : "#fff", mb: 1 }}>
                    {date}
                </Typography>
            </Box>
        </Box>
    )

    if (disabled) {
        return cardContent
    }

    return (
        <Link href={url} style={{ textDecoration: "none" }} target="_blank" rel="noopener noreferrer">
            {cardContent}
        </Link>
    )
}
