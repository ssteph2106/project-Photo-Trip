import type { FavoriteDestination } from '../types/favorite'

const FAVORITES_KEY = 'phototrip-favorites'

export const getFavorites = (): FavoriteDestination[] => {
    try {
        const savedFavorites = localStorage.getItem(FAVORITES_KEY)

        return savedFavorites ? JSON.parse(savedFavorites) as FavoriteDestination[] : []
    } catch {
        return[]
    }
}

export const saveFavorites = (favorites: FavoriteDestination[]): void => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
}