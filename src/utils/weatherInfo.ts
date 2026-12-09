interface WeatherInfo {
  description: string
  icon: string
}

const WEATHER_CODES: Record<number, WeatherInfo> = {
  0: { description: 'Cielo despejado', icon: 'sun' },
  1: { description: 'Principalmente despejado', icon: 'cloudSun' },
  2: { description: 'Parcialmente nublado', icon: 'cloudSun' },
  3: { description: 'Nublado', icon: 'cloud' },
  45: { description: 'Niebla', icon: 'fog' },
  48: { description: 'Niebla con escarcha', icon: 'fog' },
  51: { description: 'Llovizna ligera', icon: 'drizzle' },
  53: { description: 'Llovizna moderada', icon: 'drizzle' },
  55: { description: 'Llovizna intensa', icon: 'rain' },
  56: { description: 'Llovizna helada ligera', icon: 'drizzle' },
  57: { description: 'Llovizna helada intensa', icon: 'rain' },
  61: { description: 'Lluvia ligera', icon: 'rain' },
  63: { description: 'Lluvia moderada', icon: 'rain' },
  65: { description: 'Lluvia intensa', icon: 'rain' },
  66: { description: 'Lluvia helada ligera', icon: 'rain' },
  67: { description: 'Lluvia helada intensa', icon: 'rain' },
  71: { description: 'Nevada ligera', icon: 'snow' },
  73: { description: 'Nevada moderada', icon: 'snow' },
  75: { description: 'Nevada intensa', icon: 'snow' },
  77: { description: 'Granos de nieve', icon: 'snow' },
  80: { description: 'Chubascos ligeros', icon: 'drizzle' },
  81: { description: 'Chubascos moderados', icon: 'rain' },
  82: { description: 'Chubascos intensos', icon: 'thunderstorm' },
  85: { description: 'Chubascos de nieve ligeros', icon: 'snow' },
  86: { description: 'Chubascos de nieve intensos', icon: 'snow' },
  95: { description: 'Tormenta eléctrica', icon: 'thunderstorm' },
  96: { description: 'Tormenta con granizo ligero', icon: 'thunderstorm' },
  97: { description: 'Tormenta intensa', icon: 'thunderstorm' },
  99: { description: 'Tormenta con granizo intenso', icon: 'thunderstorm' },
}

export function getWeatherInfo(code: number): WeatherInfo {
  return WEATHER_CODES[code] ?? {
    description: 'Condición desconocida',
    icon: 'unknown',
  }
}

