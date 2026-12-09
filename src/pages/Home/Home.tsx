import { useRef, useState } from 'react';
import { searchCity } from "../../utils/geocoding";
import { getWeather } from "../../utils/weather";
import { getWeatherInfo } from "../../utils/weatherInfo";
import type { LocationResult } from "../../types/location";
import type { WeatherCardData, ForecastDayData } from "../../types/weather";
import WeatherCard from "../../components/WeatherCard/WeatherCard";
import Forecast from "../../components/Forecast/Forecast";
import type { FavoriteDestination } from "../../types/favorite";
import { getFavorites, saveFavorites } from "../../utils/favorites";
import Favorites from "../../components/Favorites/Favorites";
import "../../styles/Home.css";

function Home() {
const searchRequestIdRef = useRef(0);
const weatherRequestIdRef = useRef(0);

  const [city, setCity] = useState("");
  const [locations, setLocations] = useState<LocationResult[]>([]);
  const [weather, setWeather] = useState<WeatherCardData | null>(null);
  const [forecast, setForecast] = useState<ForecastDayData[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [isWeatherLoading, setIsWeatherLoading] = useState(false);

  const [error, setError] = useState("");
  const [weatherError, setWeatherError] = useState("");

  const [favorites, setFavorites] =
    useState<FavoriteDestination[]>(getFavorites);
  const [selectedLocation, setSelectedLocation] = useState<
    LocationResult | FavoriteDestination | null
  >(null);

  const [hasSearched, setHasSearched] = useState(false);

  
const handleSearch = async () => {
  const requestId = ++searchRequestIdRef.current;
  ++weatherRequestIdRef.current;

  const searchTerm = city.trim();

if (searchTerm.length < 2) {
  setError('Escribe al menos 2 caracteres para buscar una ciudad.');
  setHasSearched(false);
  setLocations([]);
  setIsLoading(false);
  return;
}

  setSelectedLocation(null);
  setHasSearched(true);
  setIsLoading(true);
  setIsWeatherLoading(false);
  setError("");
  setWeather(null);
  setForecast([]);
  setWeatherError("");
  setLocations([]);

  try {
    const data = await searchCity(searchTerm);

    if (requestId !== searchRequestIdRef.current) return;

    setLocations(data.results ?? []);
  } catch {
    if (requestId !== searchRequestIdRef.current) return;

    setError("No pudimos realizar la búsqueda. Inténtalo nuevamente.");
  } finally {
    if (requestId === searchRequestIdRef.current) {
      setIsLoading(false);
    }
  }
};

  
const handleSelectLocation = async (
  location: LocationResult | FavoriteDestination,
) => {

  ++searchRequestIdRef.current;
  setIsLoading(false);

  const requestId = ++weatherRequestIdRef.current;

  setSelectedLocation(location);
  setHasSearched(false);
  setIsWeatherLoading(true);
  setWeather(null);
  setForecast([]);
  setWeatherError("");
  setError("");
  setLocations([]);

  try {
    const data = await getWeather(location.latitude, location.longitude);

    if (requestId !== weatherRequestIdRef.current) return;

    const weatherInfo = getWeatherInfo(data.current.weather_code);

    const weatherData: WeatherCardData = {
      city: location.name,
      country: location.country,
      temperature: data.current.temperature_2m,
      apparentTemperature: data.current.apparent_temperature,
      windSpeed: data.current.wind_speed_10m,
      weatherDescription: weatherInfo.description,
      weatherIcon: weatherInfo.icon,
    };

    setWeather(weatherData);

    const forecastData: ForecastDayData[] = data.daily.time.map(
      (date, index) => {
        const dailyInfo = getWeatherInfo(data.daily.weather_code[index]);

        return {
          date,
          temperatureMax: data.daily.temperature_2m_max[index],
          temperatureMin: data.daily.temperature_2m_min[index],
          windSpeed: data.daily.wind_speed_10m_max[index],
          weatherDescription: dailyInfo.description,
          weatherIcon: dailyInfo.icon,
        };
      },
    );

    setForecast(forecastData);
  } catch {
    if (requestId !== weatherRequestIdRef.current) return;

    setWeatherError("No pudimos obtener el clima de esta ciudad.");
  } finally {
    if (requestId === weatherRequestIdRef.current) {
      setIsWeatherLoading(false);
    }
  }
};

  const handleToggleFavorite = () => {
    if (!selectedLocation) return;

    const isAlreadyFavorite = favorites.some(
      (favorite) => favorite.id === selectedLocation.id,
    );

    let updatedFavorites: FavoriteDestination[];

    if (isAlreadyFavorite) {
      updatedFavorites = favorites.filter(
        (favorite) => favorite.id !== selectedLocation.id,
      );
    } else {
      const newFavorite: FavoriteDestination = {
        id: selectedLocation.id,
        name: selectedLocation.name,
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
        country: selectedLocation.country,
        timezone: selectedLocation.timezone,
        admin1: selectedLocation.admin1,
      };

      updatedFavorites = [...favorites, newFavorite];
    }

    setFavorites(updatedFavorites);
    saveFavorites(updatedFavorites);
  };

  const handleRemoveFavorite = (id: number) => {
    const updatedFavorites = favorites.filter((favorite) => favorite.id !== id);

    setFavorites(updatedFavorites);
    saveFavorites(updatedFavorites);
  };

  return (
    <main className="home">
      <section className="hero">
        <div className="hero__content">
          <span className="hero__eyebrow">EXPLORA · DESCUBRE · CAPTURA</span>

          <h1 className="hero__title">Descubre tu próximo destino</h1>

          <p className="hero__description">
            Encuentra nuevos lugares y consulta el clima para planear tu próxima
            aventura fotográfica.
          </p>

          <form
            className="hero__search"
            onSubmit={(event) => {
              event.preventDefault();
              void handleSearch();
            }}
          >
            <label className="hero__label" htmlFor="destination">
              ¿A dónde quieres viajar?
            </label>

            <div className="hero__search-controls">
              <input
                className="hero__input"
                id="destination"
                type="search"
                placeholder="Escribe una ciudad..."
                value={city}
                onChange={(event) => setCity(event.target.value)}
                required
              />

              <button
                className="hero__button"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Buscando..." : "Buscar destino"}
              </button>
            </div>
          </form>

          <div className="hero__feedback" aria-live="polite">
            {isLoading && <p>Buscando ciudades...</p>}

            {error && <p className="hero__error">{error}</p>}

            {hasSearched && !isLoading && !error && locations.length === 0 && (
              <p>No encontramos resultados. Intenta con otra ciudad.</p>
            )}

            {locations.length > 0 && (
              <section className="hero__results">
                <h2>Selecciona tu destino</h2>

                <ul>
                  {locations.map((location) => (
                    <li key={location.id}>
                      <button
                        className="hero__result-button"
                        type="button"
                        onClick={() => void handleSelectLocation(location)}
                      >
                        <strong>{location.name}</strong>
                        {location.admin1 && `, ${location.admin1}`}
                        {`, ${location.country}`}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </section>

      <Favorites
        favorites={favorites}
        onSelect={(favorite) => void handleSelectLocation(favorite)}
        onRemove={handleRemoveFavorite}
      />

      {isWeatherLoading && (
        <p className="weather-status" aria-live="polite">
          Consultando el clima...
        </p>
      )}

      {weatherError && (
        <p className="hero__error weather-status" role="alert">
          {weatherError}
        </p>
      )}

      {weather && selectedLocation && (
        <WeatherCard
          weather={weather}
          isFavorite={favorites.some(
            (favorite) => favorite.id === selectedLocation.id,
          )}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
      {forecast.length > 0 && <Forecast days={forecast} />}
    </main>
  );
}

export default Home;
