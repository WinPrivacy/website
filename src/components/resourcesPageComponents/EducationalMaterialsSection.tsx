"use client"
import React, { useState } from "react"
import Grid from "@mui/material/Grid2"
import { Box } from "@mui/material"
import { SectionHeading } from "../SectionHeading"
import { SecondaryButton } from "../CustomButtons"
import { colors } from "@/theme/colors"
import { videos } from "../data/videos"
import { VideoPlayer } from "./VideoPlayer"
import Image from "next/image"

export const EducationalMaterialsSection: React.FC = () => {
    const [currentUrl, setCurrentUrl] = useState(videos[0].url)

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
            id="educational-materials"
        >
            <SectionHeading title="Educational materials" text="Browse our collection of articles" />
            <Grid container spacing={2} mt={2}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Box
                        sx={{
                            width: "100%",
                            aspectRatio: "16/9",
                            background: "#444",
                            borderRadius: 2,
                            overflow: "hidden"
                        }}
                    >
                        <VideoPlayer key={currentUrl} url={currentUrl} />
                    </Box>
                </Grid>
                <Grid container size={{ xs: 12, md: 4 }} sx={{ display: { xs: "none", md: "flex" } }}>
                    <Grid size={{ xs: 12 }}>
                        <Box
                            sx={{
                                width: "100%",
                                aspectRatio: "16/9",
                                background: "#444",
                                borderRadius: 2,
                                overflow: "hidden",
                                cursor: "pointer"
                            }}
                            onClick={() => setCurrentUrl(videos[1].url)}
                        >
                            <Image
                                src={videos[1].image!}
                                alt="Video placeholder"
                                width={640}
                                height={360}
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                        <Box
                            sx={{
                                width: "100%",
                                aspectRatio: "16/9",
                                background: "#444",
                                borderRadius: 2,
                                overflow: "hidden",
                                cursor: "pointer"
                            }}
                            onClick={() => setCurrentUrl(videos[2].url)}
                        >
                            <Image
                                src={videos[2].image!}
                                alt="Video placeholder"
                                width={640}
                                height={360}
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                        </Box>
                    </Grid>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }} sx={{ display: { xs: "none", md: "block" } }}>
                    <Box
                        sx={{
                            width: "100%",
                            aspectRatio: "16/9",
                            background: "#444",
                            borderRadius: 2,
                            overflow: "hidden",
                            cursor: "pointer"
                        }}
                        onClick={() => setCurrentUrl(videos[3].url)}
                    >
                        <Image
                            src={videos[3].image!}
                            alt="Video placeholder"
                            width={640}
                            height={360}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                    </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }} sx={{ display: { xs: "none", md: "block" } }}>
                    <Box
                        sx={{
                            width: "100%",
                            aspectRatio: "16/9",
                            background: "#444",
                            borderRadius: 2,
                            overflow: "hidden",
                            cursor: "pointer"
                        }}
                        onClick={() => setCurrentUrl(videos[4].url)}
                    >
                        <Image
                            src={videos[4].image!}
                            alt="Video placeholder"
                            width={640}
                            height={360}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                    </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }} sx={{ display: { xs: "none", md: "block" } }}>
                    <Box
                        sx={{
                            width: "100%",
                            aspectRatio: "16/9",
                            background: "#444",
                            borderRadius: 2,
                            overflow: "hidden",
                            cursor: "pointer"
                        }}
                        onClick={() => setCurrentUrl(videos[5]?.url)}
                    >
                        <Image
                            src={videos[5].image!}
                            alt="Video placeholder"
                            width={640}
                            height={360}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                    </Box>
                </Grid>
            </Grid>
            <Box mt={4}>
                <SecondaryButton label="View more" />
            </Box>
        </Box>
    )
}
