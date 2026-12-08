import { View, FlatList, Text } from 'react-native'
import { EventCards, SearchForm } from '../../components'
import { useLocalSearchParams } from 'expo-router'
import { useState,  useEffect } from 'react'


export default function ResultsScreen({ filters }) {
    const { searchString } = useLocalSearchParams();


  // const [searchString, setSearchString] = useState('')
  const [activities, setActivities] = useState([]);


  useEffect(() => {
    async function searchActivity() {
        const response = await fetch(`https://lost-at-c.onrender.com/activities/`)
        const data = await response.json()
        setActivities(data.activities)
    }

    searchActivity()
  }, [searchString])

  function handleSearch(userInput){
    setSearchString(userInput)
  }
  //this turns the users inputs into lowercase then checks if the activity name includes the user input, it it does the activity is shown on the result page 
    const filteredActivities = activities.filter(activity =>
        activity.activity_name
            .toLowerCase()
            .includes((searchString ?? '').toLowerCase())
    )
  return (
    <View>
      <SearchForm handleSearch={handleSearch} />

      <FlatList
        data={filteredActivities}
        keyExtractor={(item) => item.activity_id.toString()}
        renderItem={({ item }) => (
        <EventCards event={item} />
          )}
        ListEmptyComponent={
        <Text>No activities found.</Text>
        }
      />
    </View>
  )
}