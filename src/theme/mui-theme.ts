import { createTheme } from "@mui/material/styles"
import { typography } from "./typography"

const theme = createTheme({
    typography,
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "none"
                }
            }
        }
    }
    // You can add palette and other customizations here if needed
})

export default theme
