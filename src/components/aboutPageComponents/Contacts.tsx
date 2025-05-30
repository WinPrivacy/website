"use client"
import React from "react"
import { Box, Typography } from "@mui/material"
import { colors } from "@/theme/colors"
import { SectionHeading } from "@/components/SectionHeading"

export const Contacts = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            p: { xs: 3 },
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            minHeight: 340
        }}
    >
        <SectionHeading title="Contact" text="" />
        <Typography variant="body1" sx={{ color: colors.lightestGray, fontSize: 18 }}>
            womeninweb3privacy@proton.me
        </Typography>
    </Box>
)
