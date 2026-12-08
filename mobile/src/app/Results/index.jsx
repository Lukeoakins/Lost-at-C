import { View, FlatList, Text } from 'react-native'
import { EventCards, SearchForm, FilteredActivities } from '../../components'
import { useLocalSearchParams } from 'expo-router'
import { useState,  useEffect } from 'react'


export default function ResultsScreen() {
  const { searchString, filters: filtersParam} = useLocalSearchParams();
  // const [searchString, setSearchString] = useState('')
  const [activities, setActivities] = useState([]);

  //the JSON.stringyfy allows the filter tag, a JSON object  to be passed as a string to the result page
  //JSON.parse() converts the string back into a object so that it can be used in the result screen to apply as filter
  const filters = JSON.parse(
    typeof filtersParam === 'string' ? filtersParam : '{}'
  );

  useEffect(() => {
    async function searchActivity() {
        const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/activities/`)
        const data = await response.json()
        setActivities(data.activities)
    }

    searchActivity()
  }, [])

  // function handleSearch(userInput){
  //   setSearchString(userInput)
  // }
  //this turns the users inputs into lowercase then checks if the activity name includes the user input, it it does the activity is shown on the result page 
    // const filteredActivities = activities.filter(activity =>
    //     activity.activity_name
    //         .toLowerCase()
    //         .includes((searchString ?? '').toLowerCase())
    // )

    const filteredActivities = FilteredActivities(
        activities,
        searchString ?? '',
        filters
    );
  return (
    <View>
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
