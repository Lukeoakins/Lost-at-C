import { View, Text } from 'react-native'
import { useCard } from '../../contexts/CardsContexts'

export default function EventView({ activity }) {
  const { cards } = useCard()

  // Prefer the full record from context; fall back to the chatbot's row
  const full = cards.find(
    (c) => String(c.activity_id) === String(activity.activity_id)
  )
  const event = { ...activity, ...full }

  const name = event.activity_name ?? event.name
  const link = event.website ?? event.booking_url

  //need a favorite function
  return (
    <View>
      <Text>{name}</Text>
      <Text>SEND Rating: {event.rating ?? 'No rating available'}</Text>

      {/* Image and inline a start of the send rating with the name of the event/activity */}
      <Text>About</Text>
      <Text>{event.description}</Text>
      <Text>Age: {event.age_min} - {event.age_max}</Text>
      {/* list of all the accessibility function available with a tick in line */}
      {event.address ? (
        <Text>Address: {event.address}, {event.postcode}</Text>
      ) : null}
      {event.start_date ? (
        <Text>
          Calender: {event.start_date} : {event.day_of_week} : {event.start_time} - {event.end_time}
        </Text>
      ) : null}
      <Text>
        {event.price == null
          ? 'Price not listed'
          : Number(event.price) === 0
          ? 'Free'
          : `Price: £${event.price}`}
      </Text>
      {link ? <Text>Weblink: {link}</Text> : null}
    </View>
  )
}

/**import { View, Text } from 'react-native'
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

          {/* Image and inline a start of the send rating with ethe name of the name of event/activity *//*}
   /*        <Text>About</Text>
          <Text>{event.description}</Text>
          <Text>Age: {event.age_min} - {event.age_max}</Text>
          {/* list of all the accessibility function available with a tick in line *//*}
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
}*/
