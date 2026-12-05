import type { WeatherApiResponse } from '../types/weather';

const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast'

export async function getWeather(
    latitude: number,
    longitude: number,
): Promise<WeatherApiResponse> {
    const params = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current: 
        'temperature_2m,apparent_temperature,weather_code,wind_speed_10m',
        daily: 
        'weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max',
        forecast_days: '7',
        timezone: 'auto',
        temperature_unit: 'celsius',
        wind_speed_unit: 'kmh',
    })

    const response = await fetch(
       `${WEATHER_URL}?${params.toString()}`,
  )

    if (!response.ok) {
       throw new Error('No fue posible obtener el clima.')
    }

    const data: WeatherApiResponse = await response.json()

    return data
}