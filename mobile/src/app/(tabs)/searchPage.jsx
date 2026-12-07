import { globalStyles } from '@/styles/global';
import { ScrollView, Text, View } from 'react-native';
import { useCard } from '../../contexts/CardsContexts';
import { Filtertags, SearchForm, FilteredList, EventCards } from '@/components';

export default function searchScreen() {
  const { cards } = useCard()

  //This will go in the result page alogside the <EventView cards={cards}/>
  
  return (
    <ScrollView style={globalStyles.container}>
      <SearchForm />
      <Filtertags />
      <FilteredList />
      {/* {cards.map(event => (
        <EventCards key={event.activity_id} event={event} />
      ))} */}
    </ScrollView>
  );
}