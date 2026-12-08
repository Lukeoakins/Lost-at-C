import { globalStyles } from '@/styles/global';
import { ScrollView, Text, View } from 'react-native';
import { useState, useEffect } from 'react';
import { Filtertags, SearchForm, CategorisedList } from '@/components';

export default function searchScreen() {
  // const [activities, setActivities] = useState([])
  const [ searchString, setSearchString ] = useState('')
  
  // const [filters, setFilters] = useState({
  //   smallGroup: false,
  //   trainedStaff: false,
  //   stepFree: false,
  //   quietEnv: false,
  //   communicationSupport: false,
  //   lowSensory: false
  // })
  // //to fetch all the activities available
  // useEffect(() => {
  //   async function displayActivities() {
  //     const response = await fetch(`https://lost-at-c.onrender.com/activities/`)
  //     const data = await response.json()
  //     setActivities(data.activities)
  //   }

  //   displayActivities()
  // }, [])

  //   // Apply the search text and selected filters
  // const filteredActivities = FilteredActivities(
  //   activities,
  //   searchString,
  //   filters
  // )
  
  return (
    <ScrollView style={globalStyles.container}>
      <SearchForm searchString={searchString} setSearchString={setSearchString}/>
      {/* <Filtertags filters={filters} setFilters={setFilters}/> */}
      <CategorisedList />
    </ScrollView>
  );
}