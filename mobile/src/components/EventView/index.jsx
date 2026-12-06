import { View, Text } from 'react-native'
import { useCard } from '../../contexts/CardsContexts'


export default function EventView() {

  const { cards } = useCard()
  
 //need a favorite function
  return (
    <View>
      {cards.map((event) => (
        <View key={event.activity_id}>
          <Text>{event.activity_name}</Text>
          <Text>SEND Rating: {event.rating ?? 'No rating available'}</Text>

          {/* Image and inline a start of the send rating with ethe name of the name of event/activity */}
          <Text>About</Text>
          <Text>{event.description}</Text>
          <Text>Age: {event.age_min} - {event.age_max}</Text>
          {/* list of all the accessibility function available with a tick in line */}
          <Text>Address: {event.address} , {event.postcode}</Text>
          <Text>Calender: {event.start_date} : {event.day_of_week} : {event.start_time} - {event.end_time}</Text>
          <Text>
              {Number(event.price) === 0 ? 'Free' : `Price: £${event.price}`}
          </Text>
          <Text>Weblink: {event.website}</Text>
        </View>
      ))}
    </View>
    )
}
