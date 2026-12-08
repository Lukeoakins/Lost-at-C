import { ScrollView, Text, View } from 'react-native'
import { useCard } from '../../contexts/CardsContexts'
import { EventCards } from '../../components'

export default function staffTrainingandAwarenessScreen() {

  const { cards } = useCard()

  function renderList() {
    console.log('Filtered activities')
    return cards
      .filter(event => event.activity_listing.has_trained_staff === true)
      .map(event => 
        <EventCards key={event.activity_id} event={event} />)
  }
  return (
    <ScrollView>
        { renderList()}
    </ScrollView>
  )
}