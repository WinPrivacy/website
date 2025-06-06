"use client"
import dynamic from "next/dynamic"
import React from "react"

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false })

interface VideoPlayerProps {
    url: string
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ url }) => {
    return <ReactPlayer url={url} controls width="100%" height="100%" />
}
