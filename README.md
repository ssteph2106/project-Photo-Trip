# PhotoTrip

Aplicación web para viajeros y amantes de la fotografía que desean descubrir nuevos destinos y consultar las condiciones meteorológicas antes de planear su próxima aventura.

## Descripción

PhotoTrip permite buscar ciudades, consultar el clima actual y revisar el pronóstico de los próximos siete días. También permite guardar destinos favoritos para acceder a ellos posteriormente.

El proyecto combina información meteorológica con una experiencia visual inspirada en la naturaleza, los viajes y la fotografía.

## Funcionalidades

- **Búsqueda de destinos:** encuentra ciudades por su nombre.
- **Clima actual:** consulta la temperatura y las condiciones meteorológicas.
- **Pronóstico:** visualiza el pronóstico de los próximos siete días.
- **Destinos favoritos:** guarda y elimina ciudades favoritas.
- **Persistencia local:** los destinos favoritos se conservan mediante `localStorage`.
- **Estados de interfaz:** indicadores de carga, mensajes de error y resultados de búsqueda.
- **Diseño responsive:** interfaz adaptable a diferentes tamaños de pantalla.
- **Navegación:** páginas principales y «Sobre la autora».

## Tecnologías

- React
- TypeScript
- Vite
- CSS
- React Router DOM
- Fetch API
- LocalStorage
- Open-Meteo API

## API meteorológica

PhotoTrip utiliza los servicios de [Open-Meteo](https://open-meteo.com/) para obtener información geográfica y meteorológica:

- **Geocoding API:** búsqueda de ciudades y obtención de coordenadas.
- **Weather Forecast API:** consulta del clima actual y pronóstico.

Documentación: [Open-Meteo API Docs](https://open-meteo.com/en/docs).

Weather data by Open-Meteo.com

## Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone https://github.com/ssteph2106/project-Photo-Trip.git
   ```

2. Accede al directorio del proyecto:

   ```bash
   cd project-Photo-Trip
   ```

3. Instala las dependencias:

   ```bash
   npm install
   ```

4. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abre en tu navegador la dirección local que proporciona Vite.

## Scripts disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Genera la versión de producción
npm run lint     # Ejecuta el análisis estático del código
npm run preview  # Previsualiza la versión de producción
```

## Despliegue

[Agregar aquí el enlace de la aplicación desplegada].

## Repositorio

[PhotoTrip en GitHub](https://github.com/ssteph2106/project-Photo-Trip)

## Autora

Proyecto desarrollado como parte del proyecto final del bootcamp de Desarrollo Web Full Stack de TripleTen.
