import React from 'react'
import { View, Text } from 'react-native'
import EventView from '../../components/EventView'
import { getSelectedActivity } from "@/lib/selectedActivity";

export default function EventPage() {
  const activity = getSelectedActivity();

  if (!activity) {
    return <Text>No activity selected.</Text>;   // style this however you like
  }

  return (
    <View>
      <EventView activity={activity} />
    </View>
  )
}