"use client"
import React from "react"
import Button from "@mui/material/Button"
import { styled } from "@mui/material/styles"
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import Typography from "@mui/material/Typography"
import { colors } from "@/theme/colors"

// Primary Button
const PrimaryButtonRoot = styled(Button)(() => ({
    backgroundColor: colors.accentOrange,
    color: colors.lightestGray,
    fontWeight: 700,
    borderRadius: 10,
    paddingLeft: 32,
    paddingRight: 32,
    height: 60,
    "& .MuiTypography-root": {
        textTransform: "none !important"
    },
    "&:hover": {
        backgroundColor: colors.lightestGray,
        color: colors.mediumGray
    },
    "&.Mui-disabled": {
        backgroundColor: colors.mediumGray,
        color: colors.lightGray
    }
}))

function PrimaryButton({ label, ...props }: { label: string } & React.ComponentProps<typeof Button>) {
    return (
        <PrimaryButtonRoot {...props}>
            <Typography variant="button" component="span" sx={{ fontWeight: 700 }}>
                {label}
            </Typography>
        </PrimaryButtonRoot>
    )
}

// Secondary Button
const SecondaryButtonRoot = styled(Button)(() => ({
    backgroundColor: "transparent",
    color: colors.lightestGray,
    fontWeight: 700,
    borderRadius: 10,
    border: `1.5px solid ${colors.lightestGray}`,
    paddingLeft: 32,
    paddingRight: 32,
    "& .MuiTypography-root": {
        textTransform: "none !important"
    },
    "&:hover": {
        border: `1.5px solid ${colors.accentOrange}`,
        color: colors.accentOrange,
        backgroundColor: "transparent"
    },
    "&.Mui-disabled": {
        border: `1.5px solid ${colors.mediumGray}`,
        color: colors.mediumGray
    }
}))

function SecondaryButton({ label, ...props }: { label: string } & React.ComponentProps<typeof Button>) {
    return (
        <SecondaryButtonRoot {...props}>
            <Typography variant="button" component="span" sx={{ fontWeight: 700 }}>
                {label}
            </Typography>
        </SecondaryButtonRoot>
    )
}

// Tertiary Button
const TertiaryButtonRoot = styled(Button)(() => ({
    backgroundColor: "transparent",
    color: colors.accentOrange,
    fontWeight: 700,
    minWidth: 0,
    padding: 0,
    paddingLeft: 16,
    paddingRight: 16,
    transition: "color 0.2s ease-in-out",
    "& .MuiTypography-root": {
        textTransform: "none !important"
    },
    "& .MuiButton-endIcon": {
        transition: "transform 0.2s cubic-bezier(0.4,0,0.2,1)"
    },
    "&:hover .MuiButton-endIcon": {
        transform: "translateX(4px)"
    },
    "&:hover": {
        color: colors.lightestGray
    },
    "&.Mui-disabled": {
        color: colors.mediumGray
    }
}))

const TertiaryButtonRootHighlight = styled(TertiaryButtonRoot)(() => ({
    color: colors.lightestGray,
    "&:hover": {
        backgroundColor: colors.lightestGray,
        color: colors.accentOrange
    }
}))

const TertiaryButton = React.forwardRef<
    HTMLButtonElement,
    { label: string; highlight?: boolean } & React.ComponentProps<typeof Button>
>(function TertiaryButton({ label, highlight, ...props }, ref) {
    const Root = highlight ? TertiaryButtonRootHighlight : TertiaryButtonRoot
    return (
        <Root ref={ref} endIcon={<ArrowForwardIcon />} {...props}>
            <Typography variant="button" component="span" sx={{ fontWeight: 700 }}>
                {label}
            </Typography>
        </Root>
    )
})

export { PrimaryButton, SecondaryButton, TertiaryButton }
