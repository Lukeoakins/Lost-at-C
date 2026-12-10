import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from "./AuthContexts";


const FavouritesContext = createContext(null);
const API_URL = process.env.EXPO_PUBLIC_API_URL;

export function FavouritesProvider({ children }) {
    const { user, loading: authLoading } = useAuth();
    const userId = user?.id;
  const [favouriteIds, setFavouriteIds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadFavourites() {
      setLoading(true);

      try {
        const response = await fetch(`${API_URL}/favourites/${userId}`);

        if (!response.ok) {
          throw new Error(`Could not load favourites (${response.status})`);
        }

        const data = await response.json();
        const ids = (data.favourites ?? []).map(item =>
          Number(item.activity_id)
        );

        if (!cancelled) setFavouriteIds(ids);
      } catch (error) {
        console.error('Could not load favourites:', error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadFavourites();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  async function toggleFavourite(activityId) {
    const id = Number(activityId);
    const isSaved = favouriteIds.includes(id);
    const method = isSaved ? 'DELETE' : 'POST';

    const response = await fetch(
      `${API_URL}/favourites/${userId}/${id}`,
      { method }
    );

    if (!response.ok) {
      const details = await response.text();
      throw new Error(
        `Could not update favourite (${response.status}): ${details}`
      );
    }

    setFavouriteIds(current =>
      isSaved
        ? current.filter(savedId => savedId !== id)
        : [...current, id]
    );
  }

  return (
    <FavouritesContext.Provider
      value={{ favouriteIds, loading, toggleFavourite }}
    >
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const context = useContext(FavouritesContext);

  if (!context) {
    throw new Error('useFavourites must be used inside FavouritesProvider');
  }

  return context;
}
