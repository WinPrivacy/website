import React from "react"
import Box from "@mui/material/Box"
import { SectionHeading } from "@/components/SectionHeading"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import { TertiaryButton } from "@/components/CustomButtons"
import { colors } from "@/theme/colors"
import Link from "next/link"

export const HelpLineSection: React.FC = () => (
    <Box
        sx={{
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 },
            width: { xs: "100%", md: "40%" },
            boxSizing: "border-box"
        }}
    >
        <SectionHeading title="Help Line" text="" />
        <SectionSubHeading
            title="Beta, but here for you"
            text={
                "Sometimes you just need help-no introductions, no spotlight, just someone who gets it. Helpline is an anonymous form where you can reach out if you're facing a challenge, stuck on a tech issue, or simply need support navigating the Web3 space. It's not for financial aid (yet), but it is for the moments when Googling won't cut it and you need a human (or several) to have your back. We're still shaping how this initiative will work-how we respond, organize, and offer care-but the door is open. And we're listening."
            }
        />
        <Box mt={3}>
            <Link href="mailto:womeninweb3privacy@proton.me" passHref legacyBehavior>
                <a style={{ textDecoration: "none", width: "100%", display: "block" }}>
                    <TertiaryButton label="Reach Out" />
                </a>
            </Link>
        </Box>
    </Box>
)
