"use client"
import React from "react"
import Grid from "@mui/material/Grid2"
import { Box, Typography } from "@mui/material"
import { SectionHeading } from "../SectionHeading"
import { SecondaryButton } from "../CustomButtons"
import { colors } from "@/theme/colors"
import { videos } from "../data/videos"
import { VideoPlayer } from "./VideoPlayer"
import Image from "next/image"
import ReactMarkdown from "react-markdown"
import Link from "next/link"

const text = `As a grassroots offshoot of **[Web3Privacy Now](https://web3privacy.info/)**, we focus on community, care, and inclusivity-while they've already done the heavy lifting in mapping the decentralized privacy ecosystem. From mixers to messaging, wallets to infrastructure, their site is the go-to hub for discovering tools that protect your rights and your data. Head over there to explore what's out there-we trust them, and so can you.`

export const PrivacyToolsEducationSection: React.FC = () => {
    return (
        <Box
            sx={{
                border: `1px solid ${colors.accentOrange}`,
                borderRadius: 1,
                px: { xs: 2 },
                py: { xs: 4 },
                maxWidth: "100%",
                background: "#111",
                color: "#fff"
            }}
            id="privacy-tools-education"
        >
            <Grid container spacing={2} alignItems="flex-start" mb={2}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <SectionHeading title="Privacy Tools + Education" text="" />
                    <Typography variant="body1" sx={{ mt: 2, mb: 4 }} component="span">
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
                <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{ display: "flex", justifyContent: { xs: "center", md: "flex-end" }, alignItems: "flex-start" }}
                >
                    <Image
                        src="/images/privacy-tools-education.png"
                        alt="Privacy Tools + Education"
                        width={180}
                        height={180}
                        style={{
                            width: "100%",
                            maxWidth: 180,
                            height: "auto",
                            borderRadius: "50%",
                            objectFit: "cover",
                            display: "block",
                            marginBottom: 16
                        }}
                        priority
                    />
                </Grid>
            </Grid>
            <Grid container spacing={2} mt={2}>
                {videos.map((video) => (
                    <Grid key={video.url} size={{ xs: 12, md: 4 }}>
                        <Box
                            sx={{
                                width: "100%",
                                aspectRatio: "16/9",
                                background: "#444",
                                borderRadius: 2,
                                overflow: "hidden"
                            }}
                        >
                            <VideoPlayer url={video.url} />
                        </Box>
                    </Grid>
                ))}
            </Grid>
            <Box mt={4}>
                <Link href="https://www.youtube.com/@Womeninweb3Privacy" target="_blank" rel="noopener noreferrer">
                    <SecondaryButton label="View more" />
                </Link>
            </Box>
        </Box>
    )
}
