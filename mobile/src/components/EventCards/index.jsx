import React, { useState, useEffect } from 'react'
import { View, Text } from 'react-native'
import { useCard } from '../../contexts/CardsContexts'

export default function EventCards({event}) {
 
  return (
    <View>
        <View key={event.activity_id}>
          <Text>{event.activity_name}</Text>
          <Text>Age: {event.age_min} - {event.age_max}</Text>
          <Text>
              {Number(event.price) === 0 ? 'Free' : `Price: £${event.price}`}
          </Text>
          <Text>SEND Rating: {event.rating ?? 'No rating available'}</Text>
        </View>
    </View>
    )
}
