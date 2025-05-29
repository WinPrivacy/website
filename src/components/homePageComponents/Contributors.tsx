"use client"
import React from "react"
import { Box, Tooltip, Avatar } from "@mui/material"
import { SectionHeading } from "@/components/SectionHeading"
import { TertiaryButton } from "@/components/CustomButtons"
import { colors } from "@/theme/colors"
import { mockContributors } from "./mockContributors"

interface Contributor {
    image: string
    name: string
    link: string
}

interface ContributorsProps {
    contributors?: Contributor[]
}

export const Contributors: React.FC<ContributorsProps> = ({ contributors = mockContributors }) => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            p: { xs: 2 }
        }}
    >
        <SectionHeading title="Contributors" text="Contributors make up our community, join us today!" />
        <Box
            sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1.5,
                mt: 3,
                mb: 4
            }}
        >
            {contributors.map((contributor, idx) => (
                <Tooltip title={contributor.name} key={contributor.link + idx} arrow>
                    <a href={contributor.link} target="_blank" rel="noopener noreferrer">
                        <Avatar
                            src={contributor.image}
                            alt={contributor.name}
                            sx={{
                                width: 48,
                                height: 48,
                                color: colors.darkestGray,
                                transition: "transform 0.2s",
                                "&:hover": {
                                    transform: "scale(1.08)"
                                }
                            }}
                        />
                    </a>
                </Tooltip>
            ))}
        </Box>
        <Box sx={{ textAlign: "left", mt: 2 }}>
            <TertiaryButton label="Become One" />
        </Box>
    </Box>
)

export default Contributors
