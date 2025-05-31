import { events } from "@/components/data/events"

export function getUpcomingEvents() {
    const today = new Date()
    return events.filter((event) => {
        const [day, monthStr, year] = event.date.split(" ")
        const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].indexOf(
            monthStr
        )
        const eventDate = new Date(Number(year), month, Number(day))
        return eventDate >= new Date(today.getFullYear(), today.getMonth(), today.getDate())
    })
}
