import type { FavoriteDestination } from '../../types/favorite'

import mountainImage from '../../assets/images/destinations/mountains.webp'
import forestImage from '../../assets/images/destinations/forest.webp'
import coastImage from '../../assets/images/destinations/coast.webp'
import desertImage from '../../assets/images/destinations/desert.webp'

import '../../styles/Favorites.css'

interface FavoritesProps {
  favorites: FavoriteDestination[]
  onSelect: (favorite: FavoriteDestination) => void
  onRemove: (id: number) => void
}

const DESTINATION_IMAGES = [
  mountainImage,
  forestImage,
  coastImage,
  desertImage,
]

function Favorites({
  favorites,
  onSelect,
  onRemove,
}: FavoritesProps) {
  return (
    <section className="favorites">
      <div className="favorites__header">
        <p className="favorites__eyebrow">TUS PRÓXIMAS AVENTURAS</p>
        <h2 className="favorites__title">Mis destinos favoritos</h2>
        <p className="favorites__description">
          Lugares que tienes en mente para tu próxima escapada.
        </p>
      </div>

      {favorites.length === 0 ? (
        <p className="favorites__empty">
          Todavía no tienes destinos favoritos. ¡Empieza a explorar!
        </p>
      ) : (
        <ul className="favorites__list">
          {favorites.map((favorite) => {
            const imageIndex =
              Math.abs(favorite.id) % DESTINATION_IMAGES.length

            const destinationImage = DESTINATION_IMAGES[imageIndex]

            return (
              <li className="favorites__item" key={favorite.id}>
                <img
                  className="favorites__image"
                  src={destinationImage}
                  alt={`Paisaje de naturaleza que acompaña a ${favorite.name}`}
                />

                <div className="favorites__content">
                  <div className="favorites__location">
                    <h3>{favorite.name}</h3>
                    <p>
                      {favorite.admin1
                        ? `${favorite.admin1}, ${favorite.country}`
                        : favorite.country}
                    </p>
                  </div>

                  <div className="favorites__actions">
                    <button
                      className="favorites__select-button"
                      type="button"
                      onClick={() => onSelect(favorite)}
                    >
                      Consultar clima
                    </button>

                    <button
                      className="favorites__remove-button"
                      type="button"
                      onClick={() => onRemove(favorite.id)}
                      aria-label={`Eliminar ${favorite.name} de favoritos`}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default Favorites

