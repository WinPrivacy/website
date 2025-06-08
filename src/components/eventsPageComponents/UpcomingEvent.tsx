"use client"
import React from "react"
import { Box, Typography } from "@mui/material"
import { colors } from "@/theme/colors"
import Image from "next/image"
import { TertiaryButton } from "@/components/CustomButtons"

interface UpcomingEventProps {
    image: string
    title: string
    date: string
    description: string
    onButtonClick?: () => void
    highlight?: boolean // Optional: for orange background
}

export const UpcomingEvent: React.FC<UpcomingEventProps> = ({
    image,
    title,
    date,
    description,
    onButtonClick,
    highlight = false
}) => (
    <Box
        sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "stretch", md: "flex-start" },
            gap: 3,
            p: { xs: 2 },
            borderRadius: 2,
            background: highlight ? colors.accentOrange : "transparent",
            transition: "background 0.2s",
            "&:hover": {
                background: colors.accentOrange
            }
        }}
    >
        <Box
            sx={{
                minWidth: { xs: "100%", md: 180 },
                width: { xs: "100%", md: 180 },
                height: { xs: 180, md: 180 },
                borderRadius: 1,
                overflow: "hidden",
                flexShrink: 0,
                background: colors.darkerGray,
                mb: { xs: 2, md: 0 }
            }}
        >
            <Image
                src={image}
                alt={title}
                width={180}
                height={180}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
                variant="h4"
                sx={{
                    color: colors.lightestGray,
                    fontWeight: 700,
                    mb: 0.5
                }}
            >
                {title}
            </Typography>
            <Typography
                variant="body1"
                sx={{
                    color: highlight ? colors.lightestGray : colors.lighterGray,
                    fontWeight: 700,
                    mb: 1
                }}
            >
                {date}
            </Typography>
            <Typography
                variant="body1"
                sx={{
                    color: highlight ? colors.lightestGray : colors.lightGray,
                    mb: 2
                }}
            >
                {description}
            </Typography>
            <TertiaryButton label={"Sign Up"} onClick={onButtonClick} />
        </Box>
    </Box>
)
