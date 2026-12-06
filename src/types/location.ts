export interface LocationResult {
    id: number
    name: string
    latitude: number
    longitude: number
    country: string
    country_code: string
    timezone: string
    admin1?: string
}

export interface GeocodingResponse {
    results?: LocationResult[]
}