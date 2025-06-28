"use client"
import React from "react"
import { Box, Avatar, Tooltip } from "@mui/material"
import { colors } from "@/theme/colors"
import { contributors as allContributors } from "@/components/data/contributors"

interface Contributor {
    image: string
    name: string
    link: string
}

interface ContributorsProps {
    contributors?: Contributor[]
}

export const Contributors: React.FC<ContributorsProps> = ({ contributors = allContributors }) => (
    <Box
        sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1.5,
            mb: 4
        }}
    >
        {contributors.map((contributor, idx) => {
            let avatar = (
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
            )
            if (contributor.link) {
                avatar = (
                    <a href={contributor.link} target="_blank" rel="noopener noreferrer">
                        {avatar}
                    </a>
                )
            }
            return (
                <Tooltip title={contributor.name} key={contributor.link + idx} arrow>
                    {avatar}
                </Tooltip>
            )
        })}
    </Box>
)
