"use client"
import React from "react"
import { Box } from "@mui/material"
import { Contacts } from "./Contacts"
import { Grassroots } from "./Grassroots"
import Grid from "@mui/material/Grid2"

export const ContactsGrassrootsSection = () => (
    <Box width="100%" id="grassroots">
        <Grid container spacing={{ xs: 2, md: 4 }} alignItems="stretch">
            <Grid size={{ xs: 12, md: 4 }}>
                <Contacts />
            </Grid>
            <Grid size={{ xs: 12, md: 8 }}>
                <Grassroots />
            </Grid>
        </Grid>
    </Box>
)
