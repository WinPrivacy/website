"use client"
import React from "react"
import { styled } from "@mui/material/styles"
import Box from "@mui/material/Box"
import { colors } from "@/theme/colors"

const StyledBox = styled(Box)({
    display: "inline-block",
    padding: "6px 18px",
    border: `1.5px dotted ${colors.accentOrange}`,
    borderRadius: 8,
    background: colors.darkGray,
    color: colors.lightestGray,
    fontFamily: "Cairo Play, sans-serif",
    fontWeight: 400,
    fontSize: 16,
    lineHeight: "22px",
    cursor: "pointer",
    margin: "4px 8px 4px 0",
    userSelect: "none",
    "&:hover": {
        background: colors.accentOrange,
        color: colors.darkestGray,
        borderColor: colors.accentOrange
    }
})

interface HashtagBoxProps {
    children: React.ReactNode
    onClick?: () => void
}

export const HashtagBox: React.FC<HashtagBoxProps> = ({ children, onClick }) => (
    <StyledBox onClick={onClick}>{children}</StyledBox>
)
