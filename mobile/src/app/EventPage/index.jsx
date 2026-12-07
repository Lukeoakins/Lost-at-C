import { useLocalSearchParams } from 'expo-router'
import { View } from 'react-native'
import EventView from '../../components/EventView'

export default function EventScreen() {
    //useLocalSearchParams is used to help pass id through links in this case the activity_id is passed from eventCard to the EventView
    const { activity_id } = useLocalSearchParams()
    console.log('Screen ID:', activity_id)

  return (
    <View>
        <EventView activity_id={activity_id}/>
    </View>
  )
}
