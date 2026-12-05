import type { GeocodingResponse } from '../types/location';

const GEOCODING_URL: string = 'https://geocoding-api.open-meteo.com/v1/search';

export async function searchCity(
    city: string,
): Promise<GeocodingResponse> {
   const searchTerm = city.trim()
   
   if(searchTerm.length < 2) {
    return {}
   }

   const params = new URLSearchParams({
    name: searchTerm,
    count: '5',
    language: 'es',
    format: 'json',
})

const response = await fetch(
  `${GEOCODING_URL}?${params.toString()}`,  
)

if (!response.ok) {
    throw new Error('No fue posible buscar la ciudad');
}

const data: GeocodingResponse = await response.json();
return data;
}