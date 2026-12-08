import { useEffect, useState } from 'react'
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native'
import EventCards from '../EventCards'

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000'

export default function EventList() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function displayEvents() {
      try {
        const response = await fetch(`${API_URL}/activities`)   // change to your real endpoint
        if (!response.ok) throw new Error('Request failed')
        setEvents(await response.json())
      } catch (err) {
        console.log(err)
        setError('Could not load activities.')
      } finally {
        setLoading(false)
      }
    }

    displayEvents()
  }, [])

  if (loading) return <ActivityIndicator size="large" style={styles.gap} />
  if (error) return <Text style={styles.gap}>{error}</Text>

  return (
    <FlatList
      data={events}
      keyExtractor={(event) => String(event.activity_id)}
      renderItem={({ item }) => <EventCards event={item} />}
      ItemSeparatorComponent={() => <View style={{ height: 20 }} />}
      contentContainerStyle={{ paddingBottom: 24 }}
    />
  )
}

const styles = StyleSheet.create({
  gap: { marginTop: 20 },
})
