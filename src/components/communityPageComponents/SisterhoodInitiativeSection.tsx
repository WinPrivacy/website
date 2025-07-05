import React from "react"
import Box from "@mui/material/Box"
import Grid from "@mui/material/Grid2"
import { SectionHeading } from "@/components/SectionHeading"
import Paragraf from "@/components/Paragraf"
import { TertiaryButton } from "@/components/CustomButtons"
import { colors } from "@/theme/colors"
import Image from "next/image"
import Link from "next/link"

export const SisterhoodInitiativeSection: React.FC = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 },
            width: "100%",
            boxSizing: "border-box"
        }}
        id="sisterhood"
    >
        <Grid container alignItems="center" spacing={4} columns={12} direction={{ xs: "column", md: "row" }}>
            <Grid size={{ xs: 12, md: 7 }}>
                <SectionHeading title="Sisterhood Initiative" text="" />
                <Paragraf
                    title=""
                    text={
                        "No one should enter Web3 feeling lost or alone. The Sisterhood pairs newcomers with experienced guides for conferences, hackathons, and beyond-offering support, orientation, and real connection without awkwardness or ego. Whether you're brand new or deep in the space, it's about being seen, matched with care, and reminded that in Web3, sisterhood is infrastructure.\n\nReady to be matched - or down to be the sister who shows the ropes?"
                    }
                />
                <Box mt={3}>
                    <Link href="https://tally.so/r/wLNX8J" passHref legacyBehavior>
                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: "none", width: "100%", display: "block" }}
                        >
                            <TertiaryButton label="Become One" />
                        </a>
                    </Link>
                </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }} display="flex" justifyContent="center" alignItems="center">
                <Image
                    src="/images/sisterhood.png"
                    alt="Sisterhood"
                    width={800}
                    height={600}
                    style={{
                        width: "100%",
                        height: "auto",
                        maxWidth: "100%",
                        borderRadius: 32,
                        objectFit: "cover",
                        display: "block"
                    }}
                    sizes="(max-width: 900px) 100vw, 500px"
                    priority
                />
            </Grid>
        </Grid>
    </Box>
)
