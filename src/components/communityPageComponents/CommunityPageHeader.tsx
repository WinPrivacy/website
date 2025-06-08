"use client"
import React from "react"
import { Box } from "@mui/material"
import Image from "next/image"
import { colors } from "@/theme/colors"
export const CommunityPageHeader = () => {
    return (
        <Box px={{ xs: 2 }} py={{ xs: 3 }} sx={{ border: `1px solid ${colors.accentOrange}`, borderRadius: 1 }}>
            <Image
                src="/headers/community.svg"
                alt="Community Page Header"
                width={378}
                height={86}
                style={{ width: "100%", maxWidth: 378, height: "auto", maxHeight: 86 }}
                sizes="(max-width: 600px) 200px, 378px"
            />
        </Box>
    )
}
