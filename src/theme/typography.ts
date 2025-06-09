import { Tektur, Cairo_Play } from "next/font/google"
import { colors } from "./colors"

export const tektur = Tektur({ subsets: ["latin"], weight: ["700"] })
export const cairoPlay = Cairo_Play({ subsets: ["latin"], weight: ["400", "800"] })

export const typography = {
    h1: {
        fontFamily: "Tektur, sans-serif",
        fontWeight: 700,
        fontSize: "86px",
        lineHeight: "86px",
        color: colors.lightestGray
    },
    h2: {
        fontFamily: "Tektur, sans-serif",
        fontWeight: 700,
        fontSize: "64px",
        lineHeight: "64px",
        color: colors.lightestGray
    },
    h3: {
        fontFamily: "Tektur, sans-serif",
        fontWeight: 700,
        fontSize: "48px",
        lineHeight: "60px",
        color: colors.lightestGray,

        "@media (max-width: 768px)": {
            fontSize: "40px",
            lineHeight: "50px"
        }
    },
    h4: {
        fontFamily: "Tektur, sans-serif",
        fontWeight: 700,
        fontSize: "28px",
        color: colors.lighterGray,
        "@media (max-width: 768px)": {
            fontSize: "20px"
        }
    },
    h5: {
        fontFamily: "Cairo Play, sans-serif",
        fontWeight: 800,
        fontSize: "20px",
        lineHeight: "25px",
        color: colors.lighterGray
    },
    body1: {
        fontFamily: "Cairo Play, sans-serif",
        fontWeight: 400,
        fontSize: "18px",
        lineHeight: "26px",
        color: colors.lightGray,
        "@media (max-width: 768px)": {
            fontSize: "16px",
            lineHeight: "20px"
        }
    },
    button: {
        fontFamily: "Cairo Play, sans-serif",
        fontWeight: 400,
        fontSize: "20px",
        lineHeight: "28px"
    }
}
