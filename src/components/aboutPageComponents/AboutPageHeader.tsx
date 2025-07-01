"use client"
import React from "react"
import { Box } from "@mui/material"
import Image from "next/image"
import { colors } from "@/theme/colors"
export const AboutPageHeader = () => {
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
                src="/headers/about-us.svg"
                alt="About Page Header"
                height={0}
                width={340}
                style={{ height: "100%", objectFit: "contain" }}
            />
        </Box>
    )
}
