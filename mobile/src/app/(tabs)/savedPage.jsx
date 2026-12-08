import { globalStyles } from '@/styles/global';
import { ScrollView, Text, View } from 'react-native';
import { EventCards } from '@/components';
import { useCard } from '../../contexts/CardsContexts';
import { useFavourites } from '../../contexts/FavouritesContext';

export default function SavedScreen() {
  const { cards } = useCard();
  const { favouriteIds = [], loading } = useFavourites();

  const savedActivities = cards.filter(activity =>
    favouriteIds.includes(Number(activity.activity_id))
  );

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Saved</Text>

      {loading ? (
        <Text>Loading saved activities...</Text>
      ) : savedActivities.length === 0 ? (
        <Text>You haven’t saved any activities yet.</Text>
      ) : (
        <View>
          {savedActivities.map(activity => (
            <EventCards
              key={activity.activity_id}
              event={activity}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}