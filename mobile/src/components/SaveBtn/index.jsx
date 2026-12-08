import { useState } from 'react';
import { Pressable } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useFavourites } from '../../contexts/FavouritesContext';

export default function SaveBtn({ activityId }) {
  const { favouriteIds, loading, toggleFavourite } = useFavourites();
  const [isSaving, setIsSaving] = useState(false);

  const isSaved = favouriteIds.includes(Number(activityId));

  async function handlePress() {
    if (loading || isSaving) return;

    setIsSaving(true);
    try {
      await toggleFavourite(activityId);
    } catch (error) {
      console.error('Could not update favourite:', error);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Pressable
      onPress={handlePress}
      disabled={loading || isSaving}
      accessibilityRole="button"
      accessibilityLabel={isSaved ? 'Remove from favourites' : 'Add to favourites'}
    >
      <Ionicons name={isSaved ? 'heart' : 'heart-outline'} />
    </Pressable>
  );
}