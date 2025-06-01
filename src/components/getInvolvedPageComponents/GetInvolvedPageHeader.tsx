"use client"
import React from "react"
import { Box } from "@mui/material"
import Image from "next/image"
import { colors } from "@/theme/colors"
export const GetInvolvedPageHeader = () => {
    return (
        <Box px={{ xs: 2 }} py={{ xs: 3 }} sx={{ border: `1px solid ${colors.accentOrange}`, borderRadius: 1 }}>
            <Image src="/headers/get-involved.svg" alt="About Page Header" width={378} height={86} />
        </Box>
    )
}
