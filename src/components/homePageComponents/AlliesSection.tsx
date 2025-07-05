"use client"
import React from "react"
import { Box } from "@mui/material"
import { SectionHeading } from "@/components/SectionHeading"
import { TertiaryButton } from "@/components/CustomButtons"
import { colors } from "@/theme/colors"
import { allies as allAllies } from "@/components/data/allies"
import Image from "next/image"
import { Tooltip } from "@mui/material"
import Link from "next/link"

interface Ally {
    logo: string
    name: string
    link: string
}

interface AlliesProps {
    allies?: Ally[]
}

export const AlliesSection: React.FC<AlliesProps> = ({ allies = allAllies }) => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            p: { xs: 2 },
            overflow: "hidden"
        }}
    >
        <SectionHeading title="Allies" text="Contributors make up our community, join us today!" />
        <Box sx={{ mt: 2, mb: 4 }}>
            <Link href="https://tally.so/r/w5g1ev" target="_blank" rel="noopener noreferrer">
                <TertiaryButton label="Become One" />
            </Link>
        </Box>
        <Box
            sx={{
                display: "flex",
                flexDirection: "row",
                overflowX: "auto",
                gap: 3,
                pb: 2,
                "::-webkit-scrollbar": { display: "none" }
            }}
        >
            {allies.map((ally, idx) => (
                <Box
                    key={ally.link + idx}
                    sx={{
                        minWidth: 220,
                        height: 120,
                        borderRadius: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: colors.darkGray,
                        mx: 1,
                        transition: "border-color 0.2s, transform 0.2s",
                        cursor: "pointer",
                        "&:hover": {
                            borderColor: colors.accentOrange,
                            transform: "scale(1.04)"
                        }
                    }}
                >
                    <Tooltip title={ally.name} arrow>
                        <a
                            href={ally.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                height: "100%",
                                width: "100%"
                            }}
                        >
                            <Image
                                src={ally.logo}
                                alt={ally.name}
                                width={160}
                                height={60}
                                style={{ objectFit: "contain", maxHeight: 60, maxWidth: 160 }}
                            />
                        </a>
                    </Tooltip>
                </Box>
            ))}
        </Box>
    </Box>
)

export default AlliesSection
