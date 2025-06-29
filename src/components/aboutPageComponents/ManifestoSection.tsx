"use client"
import React from "react"
import { Box, Typography, Divider } from "@mui/material"
import { colors } from "@/theme/colors"
import { SectionHeading } from "@/components/SectionHeading"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import StaticCard from "@/components/StaticCard"
import Image from "next/image"
import Grid from "@mui/material/Grid2"

export const ManifestoSection = () => {
    return (
        <Box
            sx={{
                border: `1px solid ${colors.accentOrange}`,
                borderRadius: 1,
                px: { xs: 2 },
                py: { xs: 4 },
                overflow: "hidden"
            }}
            id="manifesto"
        >
            <SectionHeading title="Manifesto" text="" />
            <Grid container spacing={8} alignItems="stretch" mt={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <SectionSubHeading
                        title="Reclaiming Our Space in Privacy's Narrative"
                        text={
                            "In a digital landscape where surveillance is the default and exploitation is built into systems, privacy isn't just technical-it's political. And its politics have always been gendered.\n\nFrom Ada Lovelace's foundational work in computing to the women of Bletchley Park who broke impossible codes, women have been architects of privacy and security from the beginning. Yet our voices, perspectives, and experiences have been systematically undervalued, unacknowledged, and often deliberately erased.\n\nThis erasure doesn't just harm us-it harms privacy itself."
                        }
                    />
                    <Divider sx={{ borderColor: colors.mediumGray, my: 3 }} />
                    <SectionSubHeading
                        title="Why Privacy Needs Diverse Builders"
                        text={
                            "When medical research focused exclusively on male bodies, heart attacks in women went misdiagnosed for decades because symptoms present differently. When facial recognition was built by homogeneous teams, it failed to recognize darker skin tones. When period-tracking apps were designed without privacy at their core, they became surveillance tools during reproductive rights crises.\n\nPrivacy isn't universal when its solutions come from universal experiences that don't actually exist.\n\nIn web3, where we're building the infrastructure of tomorrow's digital autonomy, this pattern cannot continue. The systems we build now will either protect everyone or leave the most vulnerable exposed."
                        }
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ position: { xs: "static", md: "relative" }, width: "100%", minHeight: 420 }}>
                        <Box sx={{ display: { xs: "block", md: "none" } }}>
                            <Image
                                src="/images/manifesto-1.png"
                                alt="Ada Lovelace"
                                width={280}
                                height={280}
                                style={{ width: "100%", height: "auto", borderRadius: 4, marginBottom: 16 }}
                            />
                            <Image
                                src="/images/manifesto-2.png"
                                alt="Women at computers"
                                width={290}
                                height={160}
                                style={{ width: "100%", height: "auto", borderRadius: 4 }}
                            />
                        </Box>
                        <Box sx={{ display: { xs: "none", md: "block" } }}>
                            <Image
                                src="/images/manifesto-1.png"
                                alt="Ada Lovelace"
                                width={560}
                                height={560}
                                style={{
                                    width: "100%",
                                    maxWidth: 560,
                                    height: "auto",
                                    maxHeight: 560,
                                    borderRadius: 4,
                                    position: "relative",
                                    zIndex: 1
                                }}
                            />
                            <Box
                                sx={{
                                    position: "absolute",
                                    left: 40,
                                    bottom: -180,
                                    zIndex: 2,
                                    width: "100%",
                                    display: "flex",
                                    justifyContent: "flex-start"
                                }}
                            >
                                <Image
                                    src="/images/manifesto-2.png"
                                    alt="Women at computers"
                                    width={580}
                                    height={320}
                                    style={{ width: "580px", height: "320px", borderRadius: 4 }}
                                />
                            </Box>
                        </Box>
                    </Box>
                </Grid>
            </Grid>
            <Box mt={6}>
                <Grid container spacing={2} alignItems="stretch">
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Typography variant="h4" sx={{ color: colors.lightestGray, mb: 1 }}>
                            Our Commitment
                        </Typography>
                        <Typography variant="body1" sx={{ color: colors.lightGray, mb: 4 }}>
                            We don&apos;t seek to be included in spaces that weren&apos;t built for us-we&apos;re
                            creating spaces where everyone&apos;s expertise is recognized, valued, and amplified.
                        </Typography>
                        <Typography variant="body1" sx={{ color: colors.lightGray, mb: 4 }}>
                            We believe in:
                        </Typography>
                    </Grid>
                </Grid>
                <Grid
                    container
                    spacing={2}
                    columns={12}
                    alignContent="center"
                    justifyContent="space-around"
                    direction={{ xs: "column", md: "row" }}
                >
                    <Grid>
                        <StaticCard
                            icon="/icons/rectangle.svg"
                            title="Action over tokenism"
                            text="We're done with being the 'diversity panel' at conferences. We build, research, code, design, and lead."
                        />
                    </Grid>
                    <Grid>
                        <StaticCard
                            icon="/icons/slash.svg"
                            title="Community over competition"
                            text="In a field where we're often made to feel like we're competing for limited seats, we reject scarcity and create abundance."
                        />
                    </Grid>
                    <Grid>
                        <StaticCard
                            icon="/icons/circle.svg"
                            title="Security in solidarity"
                            text="Privacy vulnerabilities affect different communities in different ways. We stand with everyone fighting for their digital rights."
                        />
                    </Grid>
                    <Grid>
                        <StaticCard
                            icon="/icons/rectangle.svg"
                            title="Principled progress"
                            text="Not all innovation moves us forward. We evaluate new technologies by asking: who benefits, who is harmed, and who decides?"
                        />
                    </Grid>
                    <Grid>
                        <StaticCard
                            icon="/icons/slash.svg"
                            title="Knowledge as liberation"
                            text="We document, teach, and share freely, understanding that privacy literacy is a form of power."
                        />
                    </Grid>
                </Grid>
            </Box>
        </Box>
    )
}
