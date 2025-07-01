"use client"
import React from "react"
import { Box, Typography } from "@mui/material"
import { colors } from "@/theme/colors"
import { SectionHeading } from "@/components/SectionHeading"
import Link from "next/link"
import Image from "next/image"

export const Contacts = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            p: { xs: 3 },
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            minHeight: 180
        }}
    >
        <SectionHeading title="Contact" text="" />
        <Typography variant="body1" sx={{ color: colors.lightestGray, fontSize: 18 }}>
            <Link href="mailto:womeninweb3privacy@proton.me" className="email-link">
                womeninweb3privacy@proton.me
            </Link>
        </Typography>
        <Box mt={2} width="100%" display="flex" justifyContent="center">
            <Image
                src="/images/contact.png"
                alt="Contact"
                width={700}
                height={560}
                style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: 8,
                    objectFit: "cover",
                    maxWidth: 700
                }}
                priority
            />
        </Box>
    </Box>
)
