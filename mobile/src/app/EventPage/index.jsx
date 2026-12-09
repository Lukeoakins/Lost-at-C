import React from 'react'
import { View, Text } from 'react-native'
import { useLocalSearchParams } from 'expo-router'
import EventView from '../../components/EventView'
import { useCard } from '../../contexts/CardsContexts'
import { getSelectedActivity } from "@/lib/selectedActivity";

export default function EventPage() {
  const { activity_id } = useLocalSearchParams()
  const { cards } = useCard()

  const selected = getSelectedActivity()
  const activity =
    selected && String(selected.activity_id) === String(activity_id)
      ? selected
      : cards.find((c) => String(c.activity_id) === String(activity_id))

  if (!activity) {
    return <Text>Activity not found.</Text>
  }

  return (
    <View>
      <EventView activity={activity} />
    </View>
  )
}