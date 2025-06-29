import React from "react"
import Grid from "@mui/material/Grid2"
import { Box, Typography } from "@mui/material"
import { SectionHeading } from "../SectionHeading"
import { colors } from "@/theme/colors"
import Image from "next/image"
import ReactMarkdown from "react-markdown"

const text = `As a grassroots offshoot of **[Web3Privacy Now](https://web3privacy.info/)**, we focus on community, care, and inclusivity-while they've already done the heavy lifting in mapping the decentralized privacy ecosystem. From mixers to messaging, wallets to infrastructure, their site is the go-to hub for discovering tools that protect your rights and your data. Head over there to explore what's out there-we trust them, and so can you.`

export const PrivacyToolsSection: React.FC = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 },
            maxWidth: "100%"
        }}
        id="privacy-tools"
    >
        <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 9 }}>
                <SectionHeading title="Privacy Tools" text="" />
                <Typography variant="body1" sx={{ mt: 2 }} component="span">
                    <ReactMarkdown
                        components={{
                            a: (props) => (
                                <a {...props} style={{ color: colors.accentOrange, textDecoration: "underline" }} />
                            ),
                            strong: (props) => <strong style={{ fontWeight: 700 }}>{props.children}</strong>
                        }}
                    >
                        {text}
                    </ReactMarkdown>
                </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 3 }} display="flex" justifyContent="center" alignItems="center">
                <Image
                    src="/images/placeholder.png"
                    alt="Privacy Tools"
                    width={210}
                    height={210}
                    style={{ width: "210px", height: "210px", objectFit: "cover", borderRadius: "50%" }}
                />
            </Grid>
        </Grid>
    </Box>
)
