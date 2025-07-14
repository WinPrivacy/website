"use client"
import React from "react"
import { Box, Typography, Stack } from "@mui/material"
import { SectionHeading } from "@/components/SectionHeading"
import { colors } from "@/theme/colors"
import Image from "next/image"

const contacts = [
    {
        icon: "/icons/x-social-media-white-icon.svg",
        label: "@winprivacy",
        link: "https://twitter.com/winprivacy"
    },
    {
        icon: "/icons/telegram-white-icon.svg",
        label: "Telegram",
        link: "https://t.me/womeninweb3privacy"
    }
]

export default function GetInTouchSection() {
    return (
        <Box
            sx={{
                border: `1px solid ${colors.accentOrange}`,
                borderRadius: 1,
                px: { xs: 2 },
                py: { xs: 4 }
            }}
        >
            <SectionHeading title="Get In Touch" text="Contributors makes up our community, join us today!" />
            <Stack direction="row" spacing={0} mt={6} justifyContent="flex-start">
                {contacts.map((contact) => (
                    <Box
                        key={contact.label}
                        component="a"
                        href={contact.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                            width: 260,
                            height: 180,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            transition: "border-color 0.2s, transform 0.2s",
                            cursor: "pointer",
                            "&:hover": {
                                zIndex: 1,
                                transform: "scale(1.03)",
                                "& .contact-label": {
                                    color: colors.accentOrange
                                }
                            }
                        }}
                    >
                        <Image
                            src={contact.icon}
                            alt={contact.label}
                            width={56}
                            height={56}
                            style={{ marginBottom: 16, transition: "transform 0.2s" }}
                        />
                        <Typography
                            className="contact-label"
                            sx={{
                                color: colors.lighterGray,
                                fontSize: 22,
                                fontWeight: 500,
                                transition: "color 0.2s"
                            }}
                        >
                            {contact.label}
                        </Typography>
                    </Box>
                ))}
            </Stack>
        </Box>
    )
}
