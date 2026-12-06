import React, { useState, useEffect } from 'react'
import { View, Text } from 'react-native'

export default function EventCards() {
  const [cards, setCards] = useState([])

  const fetchInfo = async () => {
    const response = await fetch('https://lost-at-c.onrender.com/activities')
    const cardInfoData = await response.json()
    // console.log(cardInfoData);
    setCards(cardInfoData.activities)
  }

  useEffect(() => {
    fetchInfo()
  }, [])
  
 
  return (
    <View>
      {cards.map((event) => (
        <View key={event.activity_id}>
          <Text>{event.activity_name}</Text>
          <Text>Age: {event.age_min} - {event.age_max}</Text>
          <Text>
              {Number(event.price) === 0 ? 'Free' : `Price: £${event.price}`}
          </Text>
          <Text>SEND Rating: {event.rating ?? 'No rating available'}</Text>
        </View>
      ))}
    </View>
    )
}
