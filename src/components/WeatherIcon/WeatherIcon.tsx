
import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Thermometer,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

interface WeatherIconProps {
  icon: string
  size?: number
}

const WEATHER_ICONS: Record<string, LucideIcon> = {
  sun: Sun,
  cloudSun: CloudSun,
  cloud: Cloud,
  fog: CloudFog,
  drizzle: CloudDrizzle,
  rain: CloudRain,
  snow: CloudSnow,
  thunderstorm: CloudLightning,
  unknown: Thermometer,
}

function WeatherIcon({ icon, size = 48 }: WeatherIconProps) {
  const Icon = WEATHER_ICONS[icon] ?? Thermometer

  return (
    <Icon
      size={size}
      strokeWidth={1.7}
      aria-hidden="true"
    />
  )
}

export default WeatherIcon
