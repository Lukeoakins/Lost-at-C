import React from 'react'
import { View } from 'react-native'
import { Stack, useLocalSearchParams } from 'expo-router'
import EventView from '../../components/EventView'
import AppHeader from '@/components/AppHeader'
import { colors } from '@/styles/global'

export default function EventPage() {
  const { activity_id } = useLocalSearchParams()

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen
        options={{
          header: () => (
            <View style={{ backgroundColor: colors.background, paddingTop: 60, paddingHorizontal: 20, paddingBottom: 8 }}>
              <AppHeader />
            </View>
          ),
        }}
      />
      <EventView activity_id={activity_id} />
    </View>
  )
}