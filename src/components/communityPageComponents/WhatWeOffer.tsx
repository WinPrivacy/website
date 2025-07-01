import React from "react"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import { PrimaryButton } from "@/components/CustomButtons"
import { colors } from "@/theme/colors"
import Image from "next/image"
import Link from "next/link"

const offerList = [
    {
        icon: "/icons/slash.svg",
        text: "Identify real-world issues through community data"
    },
    {
        icon: "/icons/circle.svg",
        text: "Conduct targeted, experience-led research"
    },
    {
        icon: "/icons/slash.svg",
        text: "Design toolkits tailored for event integration"
    },
    {
        icon: "/icons/circle.svg",
        text: "Customize resources for each local context"
    },
    {
        icon: "/icons/slash.svg",
        text: "Deploy trained contributors to support on-site"
    }
]

export const WhatWeOffer: React.FC = () => (
    <Box
        sx={{
            border: `1px dashed ${colors.mediumGray}`,
            borderRadius: 2,
            p: { xs: 2 },
            background: "#171717",
            width: "100%",
            height: "100%",
            boxSizing: "border-box"
        }}
    >
        <SectionSubHeading title="What We Offer" text="" />
        <Box display="flex" flexDirection="column" justifyContent="space-between">
            <Box mt={4} mb={4}>
                {offerList.map((item, idx) => (
                    <Box
                        key={item.text}
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            py: 1.5,
                            borderBottom: idx !== offerList.length - 1 ? `1px solid ${colors.mediumGray}` : "none"
                        }}
                    >
                        <Image src={item.icon} alt="icon" width={24} height={24} style={{ marginRight: 18 }} />
                        <Typography variant="body1" sx={{ color: colors.lightGray }}>
                            {item.text}
                        </Typography>
                    </Box>
                ))}
            </Box>
            <Box display="flex" flexDirection={{ xs: "column", sm: "row" }} gap={2}>
                <Box>
                    <Typography variant="h5" fontWeight={800} sx={{ color: colors.lightestGray, mb: 0.5 }}>
                        Apply for the Toolkit
                    </Typography>
                    <Typography variant="body1" sx={{ color: colors.lightGray }}>
                        Let&apos;s integrate into your event!
                    </Typography>
                </Box>
                <Box minWidth={180}>
                    <Link href="https://tally.so/r/3jqQk1" passHref legacyBehavior>
                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: "none", width: "100%", display: "block" }}
                        >
                            <PrimaryButton
                                label="Apply here"
                                fullWidth
                                sx={{ fontWeight: 700, fontSize: 22, py: 1.5 }}
                            />
                        </a>
                    </Link>
                </Box>
            </Box>
        </Box>
    </Box>
)
