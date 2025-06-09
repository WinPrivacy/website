"use client"

import { useEffect } from "react"

export default function InteractiveHero() {
    useEffect(() => {
        const shapes = ["circle", "square", "grid-circle", "grid-circle", "grid-circle", "grid-circle"]
        const container = document.querySelector(".pattern-container") as HTMLElement | null

        // Create a shape (circle, square, or grid-circle)
        function createShape(type: string, size: number) {
            const shape = document.createElement("div")
            shape.classList.add(type)

            if (type === "circle" || type === "square") {
                shape.style.width = `${size}px`
                shape.style.height = `${size}px`
                shape.style.backgroundColor = "#262626"
                shape.style.borderRadius = type === "circle" ? "50%" : "0"
            } else if (type === "grid-circle") {
                shape.style.width = `${size}px`
                shape.style.height = `${size}px`
                shape.style.display = "grid"
                shape.style.gridTemplateColumns = "1fr 1fr"
                shape.style.gridTemplateRows = "1fr 1fr"
                shape.style.gap = "0.5px"

                const blackDots = Math.floor(Math.random() * 2) + 1
                const blackDotIndices = new Set()
                while (blackDotIndices.size < blackDots) {
                    blackDotIndices.add(Math.floor(Math.random() * 4))
                }

                for (let i = 0; i < 4; i++) {
                    const smallCircle = document.createElement("div")
                    smallCircle.style.width = `${size / 2 - 0.5}px`
                    smallCircle.style.height = `${size / 2 - 0.5}px`
                    smallCircle.style.borderRadius = "50%"
                    smallCircle.style.backgroundColor = blackDotIndices.has(i) ? "black" : "#262626"
                    shape.appendChild(smallCircle)
                }
            }

            return shape
        }

        // Change a shape's type and temporarily turn it white
        function changeShape(cell: HTMLDivElement, size: number) {
            let newType
            do {
                newType = shapes[Math.floor(Math.random() * shapes.length)]
            } while (newType === cell.dataset.type)

            cell.innerHTML = ""
            cell.dataset.type = newType
            const newShape = createShape(newType, size)
            cell.appendChild(newShape)

            if (newType === "circle" || newType === "square") {
                newShape.style.backgroundColor = "white"
            } else {
                Array.from(newShape.children).forEach(
                    (child) => ((child as HTMLElement).style.backgroundColor = "white")
                )
            }

            setTimeout(
                () => {
                    if (newType === "circle" || newType === "square") {
                        newShape.style.backgroundColor = "#262626"
                    } else {
                        Array.from(newShape.children).forEach((child, index) => {
                            ;(child as HTMLElement).style.backgroundColor = index % 2 === 0 ? "#262626" : "black"
                        })
                    }
                },
                Math.random() * 1200 + 800
            ) // White duration: 0.8s to 2s
        }

        // Random blinking logic
        function startRandomBlinking(size: number) {
            if (!container) return
            const cells = Array.from(container.querySelectorAll(".cell"))
            const activeBlinks = new Set()

            function blinkCell(cell: unknown) {
                if (activeBlinks.size < 8 && !activeBlinks.has(cell)) {
                    activeBlinks.add(cell)
                    changeShape(cell as HTMLDivElement, size)
                    setTimeout(() => activeBlinks.delete(cell), Math.random() * 1200 + 800)
                }
                setTimeout(() => blinkCell(cell), Math.random() * 4200 + 800) // Blink interval: 0.8s to 5s
            }

            cells.forEach((cell) => setTimeout(() => blinkCell(cell), Math.random() * 2000))
        }

        // Generate the grid
        function generateGrid() {
            const width = window.innerWidth
            const height = window.innerHeight
            const cellSize = 20
            const columns = Math.floor(width / cellSize)
            const rows = Math.floor(height / cellSize)

            if (!container) return

            container!.style.gridTemplateColumns = `repeat(${columns}, ${cellSize}px)`
            container!.style.gridTemplateRows = `repeat(${rows}, ${cellSize}px)`
            container!.style.gap = "2px"
            container!.innerHTML = ""

            for (let i = 0; i < columns * rows; i++) {
                const cell = document.createElement("div")
                cell.classList.add("cell")
                cell.dataset.type = shapes[Math.floor(Math.random() * shapes.length)]
                cell.appendChild(createShape(cell.dataset.type, cellSize - 2))
                cell.addEventListener("mouseenter", () => changeShape(cell, cellSize - 2))
                container.appendChild(cell)
            }

            startRandomBlinking(cellSize - 2)
        }

        // Initialize grid
        generateGrid()
        window.addEventListener("resize", generateGrid)
    }, [])

    return <div className="pattern-container"></div>
}
