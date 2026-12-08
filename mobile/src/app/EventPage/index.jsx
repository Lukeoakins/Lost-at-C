import { useLocalSearchParams } from 'expo-router'
import { View, Text } from 'react-native'
import EventView from '../../components/EventView'
import { getSelectedActivity } from '@/lib/selectedActivity'

export default function EventScreen() {
  const { activity_id } = useLocalSearchParams()
  const selected = getSelectedActivity()

  const activity =
    activity_id && String(selected?.activity_id) !== String(activity_id)
      ? undefined
      : selected

  if (!activity_id && !activity) {
    return <Text>No activity selected.</Text>
  }

  return (
    <View>
      <EventView activity_id={activity_id} activity={activity} />
    </View>
  )
}