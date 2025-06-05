import React from "react"
import { Box } from "@mui/material"
import { colors } from "@/theme/colors"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import Image from "next/image"

export const Bounties: React.FC = () => (
    <Box
        sx={{
            width: "100%",
            height: "100%",
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
        }}
    >
        <SectionSubHeading
            title={"Apply for Research Bounties"}
            text={
                "Got a question no one's asking yet? We want to hear it. Whether you're a researcher ready to dive into a gender-informed privacy topic, or a sponsor interested in funding research that actually shifts the conversation, this is your starting point. We fund womxn-led research at the intersection of gender, cryptography, and privacy—because the people living the questions deserve to lead the answers.\n\nYou can apply for funding, pitch an idea, or even suggest a research direction you'd like to see explored. We'll match topics with researchers, collaborators, or sponsors when needed. If it's bold, nuanced, and gender-aware—we're listening."
            }
        />
        <Image
            src="/images/placeholder.png"
            alt=""
            width={140}
            height={140}
            style={{
                borderRadius: "50%",
                backgroundColor: "white",
                width: "140px",
                height: "140px"
            }}
        />
    </Box>
)
export const Scholarships: React.FC = () => (
    <Box
        sx={{
            width: "100%",
            height: "100%",
            border: `1px solid ${colors.accentOrange}`,
            borderRadius: 1,
            px: { xs: 2 },
            py: { xs: 4 },

            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
        }}
    >
        <SectionSubHeading
            title={"Scholarships to Open Doors"}
            text={
                "Access shouldn't depend on a bank account. Our scholarship program supports womxn in privacy—whether it's speaking at events, attending retreats, doing research, or launching projects.\n\n We've already supported a member to attend the Aztec Noir retreat in Italy, and that's just the beginning. We also connect privacy-focused sponsors with womxn ready to contribute. Whether you're seeking support or offering it, we're here to help make it happen."
            }
        />
        <Image
            src="/images/placeholder.png"
            alt=""
            width={140}
            height={140}
            style={{
                borderRadius: "50%",
                backgroundColor: "white",
                width: "140px",
                height: "140px"
            }}
        />
    </Box>
)
