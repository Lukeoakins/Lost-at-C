import React from 'react'
import { ScrollView, Text, View } from 'react-native'
import { useCard } from '../../contexts/CardsContexts'
import { EventCards } from '../../components'

export default function groupSetandSupScreen() {

  const { cards } = useCard()

  function renderList() {
    console.log('Filtered activities')
    return cards
      .filter(event => event.activity_listing.is_small_group === true)
      .map(event => 
        <EventCards key={event.activity_id} event={event} />)
  }
  return (
    <ScrollView>
        { renderList()}
    </ScrollView>
  )
}
