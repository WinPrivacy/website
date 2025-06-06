"use client"
import React, { useRef, useState, useEffect } from "react"
import { Box, Button, Stack } from "@mui/material"
import { SectionSubHeading } from "../SectionSubHeading"
import { BlogCard } from "./BlogCard"
import { blogCards } from "../data/blogCards"
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew"
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos"

const navButtonStyles = (active: boolean, disabled: boolean) => ({
    minWidth: 40,
    minHeight: 40,
    border: "1.5px solid",
    borderColor: disabled ? "#333" : active ? "#ff9800" : "#ff9800",
    background: active ? "#ff9800" : disabled ? "#222" : "transparent",
    color: disabled ? "#555" : active ? "#fff" : "#ff9800",
    borderRadius: 1,
    boxShadow: "none",
    transition: "all 0.2s",
    cursor: disabled ? "not-allowed" : "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    p: 0,
    "&:hover": !disabled && !active ? { background: "#232323", color: "#fff" } : {}
})

export const BlogSlider: React.FC = () => {
    const scrollRef = useRef<HTMLDivElement>(null)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(false)

    // Check scroll position to enable/disable buttons
    const checkScroll = () => {
        const el = scrollRef.current
        if (!el) return
        setCanScrollLeft(el.scrollLeft > 0)
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
    }

    useEffect(() => {
        checkScroll()
        const el = scrollRef.current
        if (!el) return
        el.addEventListener("scroll", checkScroll)
        window.addEventListener("resize", checkScroll)
        return () => {
            el.removeEventListener("scroll", checkScroll)
            window.removeEventListener("resize", checkScroll)
        }
    }, [])

    // Scroll by one card width
    const scrollByCard = (dir: "left" | "right") => {
        const el = scrollRef.current
        if (!el) return
        const card = el.querySelector("[data-blog-card]") as HTMLElement
        if (!card) return
        const scrollAmount = card.offsetWidth + 24 // 24px gap
        el.scrollBy({ left: dir === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" })
    }

    return (
        <Box mt={4}>
            <SectionSubHeading title="Current Reading" text="Browse our collection of articles" />
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                <Box />
                <Box display="flex" gap={1} mb={1}>
                    <Button
                        onClick={() => scrollByCard("left")}
                        sx={navButtonStyles(false, !canScrollLeft)}
                        disabled={!canScrollLeft}
                        aria-label="Previous"
                    >
                        <ArrowBackIosNewIcon fontSize="small" />
                    </Button>
                    <Button
                        onClick={() => scrollByCard("right")}
                        sx={navButtonStyles(false, !canScrollRight)}
                        disabled={!canScrollRight}
                        aria-label="Next"
                    >
                        <ArrowForwardIosIcon fontSize="small" />
                    </Button>
                </Box>
            </Stack>
            <Box
                ref={scrollRef}
                sx={{
                    display: "flex",
                    gap: 3,
                    overflowX: "auto",
                    scrollbarColor: "#ff9800 #222",
                    scrollbarWidth: "thin",
                    pb: 3,
                    "&::-webkit-scrollbar": {
                        height: 8,
                        background: "#222"
                    },
                    "&::-webkit-scrollbar-thumb": {
                        background: "#ff9800",
                        borderRadius: 4
                    }
                }}
            >
                {blogCards.map((item, i) => (
                    <Box key={i} data-blog-card>
                        <BlogCard {...item} />
                    </Box>
                ))}
            </Box>
        </Box>
    )
}
