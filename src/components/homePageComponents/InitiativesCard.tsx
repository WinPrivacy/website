import React from "react"
import { Box, Typography } from "@mui/material"
import { colors } from "@/theme/colors"
import Image from "next/image"
import Link from "next/link"

interface InitiativesCardProps {
    icon: string
    title: string
    text: string
    href?: string
}

export const InitiativesCard = ({ icon, title, text, href }: InitiativesCardProps) => {
    const CardContent = (
        <Box
            sx={{
                flex: 1,
                height: "100%",
                backgroundColor: colors.darkestGray,
                border: `1.5px solid ${colors.mediumGray}`,
                borderRadius: 2,
                p: 3,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                minHeight: 180,
                transition: "background 0.2s",
                cursor: href ? "pointer" : undefined,
                "&:hover": href
                    ? {
                          backgroundColor: colors.darkGray,
                          borderColor: colors.lightGray
                      }
                    : {}
            }}
        >
            <Box mb={2}>
                <Image
                    src={icon}
                    alt={title}
                    width={48}
                    height={48}
                    style={{ width: 48, height: 48, borderRadius: 2 }}
                />
            </Box>
            <Typography variant="h5" component="div" gutterBottom sx={{ fontWeight: 800 }}>
                {title}
            </Typography>
            <Typography variant="body1" sx={{ color: colors.lightGray }}>
                {text}
            </Typography>
        </Box>
    )
    return href ? (
        <Link href={href} style={{ textDecoration: "none" }}>
            {CardContent}
        </Link>
    ) : (
        CardContent
    )
}
