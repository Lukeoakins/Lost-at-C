import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { globalStyles, colors } from '@/styles/global'
import { useCard } from '../../contexts/CardsContexts'
import EventCards from '../EventCards'
import { Stack } from 'expo-router'
import AppHeader from '../AppHeader'

export default function SendCriteriaList({ title, criteria }) {
  const { cards = [] } = useCard()

  const matches = cards.filter(
    (event) => event.activity_listing?.[criteria] === true
  )

  return (
    <ScrollView
      style={globalStyles.container}
      contentContainerStyle={styles.content}
    >
        <Stack.Screen
  options={{
    header: () => (
      <View style={{ backgroundColor: colors.background, paddingTop: 60, paddingHorizontal: 20, paddingBottom: 8 }}>
        <AppHeader />
      </View>
    ),
  }}
/>
      <Text style={styles.title}>{title}</Text>

      {matches.length === 0 ? (
        <Text style={styles.message}>No activities found.</Text>
      ) : (
        <View style={styles.list}>
          {matches.map((event) => (
            <EventCards key={event.activity_id} event={event} />
          ))}
        </View>
      )}
    </ScrollView>
  )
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
})