import React from "react"
import Box from "@mui/material/Box"
import ReactMarkdown from "react-markdown"
import Typography from "@mui/material/Typography"

interface CircleTextProps {
    text: string
}

export const CircleText: React.FC<CircleTextProps> = ({ text }) => (
    <Box
        sx={{
            width: { xs: 270, md: 300 },
            height: { xs: 270, md: 300 },
            border: `1px solid #ffffff`,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            mx: "auto",
            background: "#111111"
        }}
    >
        <Box sx={{ px: 3, width: "100%" }}>
            <ReactMarkdown
                components={{
                    strong: ({ ...props }) => (
                        <Typography variant="body1" fontWeight={700}>
                            {props.children}
                        </Typography>
                    ),
                    p: ({ ...props }) => (
                        <Typography variant="body1" component="span">
                            {props.children}
                        </Typography>
                    )
                }}
            >
                {text}
            </ReactMarkdown>
        </Box>
    </Box>
)
