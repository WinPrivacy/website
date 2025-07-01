"use client"
import React from "react"
import { Box } from "@mui/material"
import { colors } from "@/theme/colors"
import { SectionHeading } from "@/components/SectionHeading"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import Image from "next/image"

export const Grassroots = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            p: { xs: 3 },
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "stretch",
            gap: { xs: 4, md: 6 }
        }}
    >
        <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <SectionHeading title="Grassroots" text="" />
            <SectionSubHeading
                title="From W3PN"
                text={`Womxn in Web3 Privacy began as a grassroots initiative within Web3Privacy Now, a project dedicated to advancing the decentralized privacy ecosystem. While WPN maps the tools and protocols driving the future of private tech, we asked a more specific question: What if privacy was built with womxn in mind from the start?\nFrom that question grew a sister collective focused on research, care infrastructure, and creating spaces where privacy serves those most often overlooked-not as an add-on, but as the default.`}
            />
        </Box>
        <Box
            sx={{
                flex: 1,
                minWidth: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }}
        >
            <Image
                src="/images/w3pn.png"
                alt="W3PN Logo"
                width={260}
                height={260}
                style={{
                    borderRadius: "50%",
                    objectFit: "cover",
                    width: 260,
                    height: 260
                }}
                priority
            />
        </Box>
    </Box>
)
