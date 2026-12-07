import type { FavoriteDestination } from '../types/favorite'

const FAVORITES_KEY = 'phototrip-favorites'

export const getFavorites = (): FavoriteDestination[] => {
  try {
    const savedFavorites = localStorage.getItem(FAVORITES_KEY)

    return savedFavorites
      ? (JSON.parse(savedFavorites) as FavoriteDestination[])
      : []
  } catch {
    return []
  }
}

export const saveFavorites = (favorites: FavoriteDestination[]): void => {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  } catch {
    console.error('No se pudieron guardar los destinos favoritos.')
  }
}
