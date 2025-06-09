import React from "react"
import Box from "@mui/material/Box"
import Grid from "@mui/material/Grid2"
import { SectionSubHeading } from "@/components/SectionSubHeading"
import Image from "next/image"

export const IdeasMeetAction: React.FC = () => (
    <Box sx={{ width: "100%" }}>
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="flex-start" justifyContent="center" columns={12}>
            <Grid size={{ xs: 12, md: 5 }}>
                <SectionSubHeading
                    title="Where Ideas Meet Action"
                    text={
                        "Our community runs on connection, not metrics. Each month, we gather online to share progress, spotlight womxn-led privacy work, and co-create what's next. These aren't passive webinars - they're collaborative spaces where real conversations spark real momentum."
                    }
                />
            </Grid>
            <Grid size={{ xs: 12, md: 7 }} display="flex" flexDirection={{ xs: "column", md: "row" }} gap={4}>
                <Box flex={1} display="flex" justifyContent="center" sx={{ maxWidth: { xs: 270, md: 350 } }}>
                    <Image
                        src="/images/meetup.png"
                        alt="Community meetup"
                        width={350}
                        height={350}
                        style={{ width: "100%", height: "auto", borderRadius: 4, objectFit: "cover" }}
                        priority
                    />
                </Box>
                <Box flex={1} display="flex" justifyContent="center" sx={{ maxWidth: { xs: 270, md: 350 } }}>
                    <Image
                        src="/images/meetup.png"
                        alt="Community meetup duplicate"
                        width={350}
                        height={350}
                        style={{ width: "100%", height: "auto", borderRadius: 4, objectFit: "cover" }}
                        priority
                    />
                </Box>
            </Grid>
        </Grid>
    </Box>
)
