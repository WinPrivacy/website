import { useEffect, useState } from "react"

export function useHeaderImageScale(): number {
    const [scale, setScale] = useState(1)

    useEffect(() => {
        function updateScale() {
            const minW = 320
            const maxW = 600
            const minScale = 0.4
            const maxScale = 1
            const w = window.innerWidth
            if (w <= minW) {
                setScale(minScale)
            } else if (w >= maxW) {
                setScale(maxScale)
            } else {
                // Linear interpolation
                const s = minScale + ((w - minW) / (maxW - minW)) * (maxScale - minScale)
                setScale(s)
            }
        }
        updateScale()
        window.addEventListener("resize", updateScale)
        return () => window.removeEventListener("resize", updateScale)
    }, [])

    return scale
}
