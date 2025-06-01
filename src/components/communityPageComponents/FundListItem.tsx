import React from "react"
import Box from "@mui/material/Box"
import Paragraf from "@/components/Paragraf"
import Image from "next/image"

interface FundListItemProps {
    title: string
    text: string
    image: string
}

export const FundListItem: React.FC<FundListItemProps> = ({ title, text, image }) => (
    <Box
        sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            gap: { xs: 3, md: 6 },
            width: "100%"
        }}
    >
        <Image
            src={image}
            alt={title}
            width={130}
            height={130}
            style={{ width: 130, height: 130, borderRadius: "50%", objectFit: "cover" }}
        />
        <Box sx={{ flex: 1 }}>
            <Paragraf title={title} text={text} />
        </Box>
    </Box>
)
