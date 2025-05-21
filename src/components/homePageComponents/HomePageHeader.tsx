"use client"
import React from "react"
import { PrimaryButton, SecondaryButton, TertiaryButton } from "@/components/CustomButtons"
import { Box, Typography } from "@mui/material"

export default function HomePageHeader() {
    return (
        <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" gap={4}>
            <Typography variant="h3" align="center" gutterBottom>
                Privacy wasn't built with us in mind.
                <br />
                So we're building it ourselves.
            </Typography>
            <Typography variant="body1" align="center" gutterBottom>
                Womxn in Web3 Privacy is a grassroots collective reclaiming
                <br />
                space in privacy, cryptography, and digital autonomy
            </Typography>
            <PrimaryButton label="Join the Movement" />
            <SecondaryButton label="Join the Movement" />
            <TertiaryButton label="Become One" />
        </Box>
    )
}
