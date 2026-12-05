export interface WeatherCardData {
    city: string
    country: string
    temperature: number
    apparentTemperature: number
    windSpeed: number
    weatherDescription: string
    weatherIcon: string
}

export interface CurrentWeather {
  time: string
  temperature_2m: number
  apparent_temperature: number
  weather_code: number
  wind_speed_10m: number
}

export interface DailyWeather {
  time: string[]
  weather_code: number[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
  wind_speed_10m_max: number[]
}

export interface WeatherApiResponse {
  current: CurrentWeather
  daily: DailyWeather
  timezone: string
}

export interface ForecastDayData {
  date: string
  temperatureMax: number
  temperatureMin: number
  windSpeed: number
  weatherDescription: string
  weatherIcon: string
}