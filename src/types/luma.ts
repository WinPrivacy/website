export interface LumaEvent {
    api_id: string
    start_at: string
    event: {
        cover_url: string
        name: string
        event_type: string
        url: string
    }
    description?: string
}
