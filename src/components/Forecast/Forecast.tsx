import type { ForecastDayData } from '../../types/weather'
import WeatherIcon from '../WeatherIcon/WeatherIcon'
import '../../styles/Forecast.css'

interface ForecastProps {
  days: ForecastDayData[]
}

function Forecast({ days }: ForecastProps) {
  const formatDate = (date: string) => {
    const [year, month, day] = date.split('-').map(Number)

    return new Date(year, month - 1, day).toLocaleDateString('es-MX', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })
  }

  return (
    <section className="forecast">
      <h2 className="forecast__title">Pronóstico de 7 días</h2>

      <div className="forecast__list">
        {days.map((day) => (
          <article className="forecast__card" key={day.date}>
            <h3 className="forecast__date">
              {formatDate(day.date)}
            </h3>

            <div className="forecast__icon">
              <WeatherIcon icon={day.weatherIcon} size={38} />
            </div>

            <p className="forecast__description">
              {day.weatherDescription}
            </p>

            <div className="forecast__temperatures">
              <strong>{Math.round(day.temperatureMax)}°</strong>
              <span>{Math.round(day.temperatureMin)}°</span>
            </div>

            <p className="forecast__wind">
              Viento: {day.windSpeed} km/h
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Forecast
  