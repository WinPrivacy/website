"use client"
import React from "react"
import { Box, Typography } from "@mui/material"
import { colors } from "@/theme/colors"
import Image from "next/image"

interface StaticCardProps {
    icon: string // path to icon image
    title: string
    text: string
}

const StaticCard: React.FC<StaticCardProps> = ({ icon, title, text }) => (
    <Box
        sx={{
            border: `1.5px dashed ${colors.mediumGray}`,
            borderRadius: 2,
            background: colors.darkerGray,
            p: 3,
            width: 250,
            minHeight: 250,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "flex-start",
            gap: 2,
            height: "100%"
        }}
    >
        <Image src={icon} alt="icon" width={16} height={16} style={{ marginBottom: 8 }} />
        <Typography variant="h5" fontWeight={700} sx={{ color: colors.lightestGray, mb: 1 }}>
            {title}
        </Typography>
        <Typography variant="body1" sx={{ color: colors.lightGray }}>
            {text}
        </Typography>
    </Box>
)

export default StaticCard
