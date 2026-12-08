import { globalStyles } from '@/styles/global';
import { Text, ScrollView, FlatList} from 'react-native';
import { useState } from 'react';


export default function SavedScreen() {
  const [savedEvents, setSavedEvents] = useState([])

  const handleSave = (event) => {
    //This checks if the event has been saved previously, if its in the prviuosly saved event list
    setSavedEvents((prevEvents) => {
      const isSaved = prevEvents.some(
        saved => saved.activity_id === event.activity_id
      )

      //if it is then the the button removes it 
      if (isSaved) {
        return prevEvents.filter(
          saved => saved.activity_id !== event.activity_id
        )
      }
      //if it is not then the event is added 
      return [...prevEvents, event]
    })
  }
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Saved</Text>
      <FlatList 
        data={savedEvents}
        keyExtractor={(event) => event.activity_id.toString() }
        renderItem={({ event }) => (
          <Text>{event.activity_name}</Text>
        )}
      />
    </ScrollView>
  );
}