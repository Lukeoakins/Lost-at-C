import { globalStyles, colors } from '@/styles/global';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { EventCards } from '@/components';
import { useCard } from '../../contexts/CardsContexts';
import { useFavourites } from '../../contexts/FavouritesContext';

export default function SavedScreen() {
  const { cards = [] } = useCard();
  const { favouriteIds = [], loading } = useFavourites();

  const savedActivities = cards.filter(activity =>
    favouriteIds.includes(Number(activity.activity_id))
  );

  return (
    <ScrollView
      style={globalStyles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Saved</Text>

      {loading ? (
        <Text style={styles.message}>Loading saved activities...</Text>
      ) : savedActivities.length === 0 ? (
        <Text style={styles.message}>You haven’t saved any activities yet.</Text>
      ) : (
        <View style={styles.list}>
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

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingBottom: 40 },
  title: {
    fontSize: 28,
    fontFamily: 'Nunito_700Bold',
    color: colors.primary,
    marginBottom: 16,
  },
  list: { gap: 24 },
  message: {
    fontSize: 16,
    fontFamily: 'Nunito_600SemiBold',
    color: colors.text,
  },
});