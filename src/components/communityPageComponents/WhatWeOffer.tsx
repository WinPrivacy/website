import React from "react"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import { PrimaryButton } from "@/components/CustomButtons"
import { colors } from "@/theme/colors"
import Image from "next/image"

const offerList = [
    {
        icon: "/icons/slash.svg",
        text: "Funding for venues, food, or materials"
    },
    {
        icon: "/icons/circle.svg",
        text: "Training to create safer, more inclusive spaces"
    },
    {
        icon: "/icons/slash.svg",
        text: "Remote contributions from privacy experts"
    },
    {
        icon: "/icons/circle.svg",
        text: "Security guidance for sensitive gatherings"
    },
    {
        icon: "/icons/slash.svg",
        text: "Educational materials adapted to local contexts"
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
                        Apply for Support
                    </Typography>
                    <Typography variant="body1" sx={{ color: colors.lightGray }}>
                        We&apos;d love to hear your idea.
                    </Typography>
                </Box>
                <Box minWidth={180}>
                    <PrimaryButton label="Apply here" fullWidth sx={{ fontWeight: 700, fontSize: 22, py: 1.5 }} />
                </Box>
            </Box>
        </Box>
    </Box>
)
