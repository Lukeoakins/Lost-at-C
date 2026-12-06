import { globalStyles } from '@/styles/global';
import { Text, View } from 'react-native';
import { useState, useEffect } from 'react';
import { Filtertags, SearchForm, EventView } from '@/components';

export default function searchScreen() {

  //This will go in the result page alogside the <EventView cards={cards}/>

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
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Search</Text>
      <SearchForm />
      <Filtertags />
    </View>
  );
}