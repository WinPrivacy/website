"use client"
import React from "react"
import { Box } from "@mui/material"
import Image from "next/image"
import { colors } from "@/theme/colors"
import { useHeaderImageScale } from "../pageHeaderUtils"

export const CommunityPageHeader = () => {
    const scale = useHeaderImageScale()
    return (
        <Box
            sx={{
                border: `1px solid ${colors.accentOrange}`,
                borderRadius: 1,
                display: "flex",
                height: 90,
                pl: 2,
                pt: 2,
                pb: 0.5
            }}
        >
            <Image
                src="/headers/community.svg"
                alt="Community Page Header"
                height={0}
                width={428 * scale}
                style={{ height: "100%", objectFit: "contain" }}
            />
        </Box>
    )
}
