import HomePageHeader from "@/components/homePageComponents/HomePageHeader"
import { InitiativesSection } from "@/components/homePageComponents/InitiativesSection"

export default function Home() {
    return (
        <div className="text-[18px] text-center">
            Website Text
            <HomePageHeader />
            <InitiativesSection />
        </div>
    )
}
