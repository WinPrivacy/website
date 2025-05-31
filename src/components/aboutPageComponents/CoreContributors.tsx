"use client"
import React from "react"
import { Box, Tooltip } from "@mui/material"
import { colors } from "@/theme/colors"
import Image from "next/image"
import { coreContributors } from "@/components/data/coreContributors"

interface Contributor {
    image: string
    name: string
    link: string
}

interface CoreContributorsProps {
    contributors?: Contributor[]
}

export const CoreContributors: React.FC<CoreContributorsProps> = ({ contributors = coreContributors }) => (
    <Box
        sx={{
            width: "100%",
            boxSizing: "border-box",
            maxWidth: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: 2,
            justifyItems: "center",
            alignItems: "center"
        }}
    >
        {contributors.map((contributor, idx) => (
            <Tooltip title={contributor.name} key={contributor.link + idx} arrow>
                <a
                    href={contributor.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: "block", width: 120, height: 160 }}
                >
                    <Box
                        sx={{
                            width: 120,
                            height: 160,
                            borderRadius: 2,
                            overflow: "hidden",
                            transition: "transform 0.2s, box-shadow 0.2s",
                            boxShadow: "none",
                            "&:hover": {
                                transform: "scale(1.06)",
                                boxShadow: `0 4px 24px 0 ${colors.mediumGray}`
                            }
                        }}
                    >
                        <Image
                            src={contributor.image}
                            alt={contributor.name}
                            width={120}
                            height={160}
                            style={{ width: 120, height: 160, objectFit: "cover", borderRadius: 8 }}
                        />
                    </Box>
                </a>
            </Tooltip>
        ))}
    </Box>
)
