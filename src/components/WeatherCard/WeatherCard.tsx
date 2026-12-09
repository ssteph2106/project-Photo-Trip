import type { WeatherCardData } from '../../types/weather'
import WeatherIcon from '../WeatherIcon/WeatherIcon'
import '../../styles/WeatherCard.css'

interface WeatherCardProps {
  weather: WeatherCardData
  isFavorite: boolean
  onToggleFavorite: () => void
}

function WeatherCard({
  weather,
  isFavorite,
  onToggleFavorite,
}: WeatherCardProps) {
  return (
    <article className="weather-card">
      <div className="weather-card__location">
        <h2 className="weather-card__city">{weather.city}</h2>
        <p className="weather-card__country">{weather.country}</p>
      </div>

      <div className="weather-card__main">
        <div className="weather-card__icon">
          <WeatherIcon icon={weather.weatherIcon} size={76} />
      </div>

        <div>
          <p className="weather-card__temperature">
            {Math.round(weather.temperature)}°C
          </p>
          <p className="weather-card__description">
            {weather.weatherDescription}
          </p>
        </div>
      </div>

      <div className="weather-card__details">
        <p>
          Sensación térmica:
          <strong> {Math.round(weather.apparentTemperature)}°C</strong>
        </p>

        <p>
          Viento:
          <strong> {weather.windSpeed} km/h</strong>
        </p>
      </div>

      <button
        className="weather-card__favorite-button"
        type="button"
        onClick={onToggleFavorite}
        aria-pressed={isFavorite}
      >
        {isFavorite ? '♥ Quitar de favoritos' : '♡ Guardar en favoritos'}
      </button>
    </article>
  )
}

export default WeatherCard
