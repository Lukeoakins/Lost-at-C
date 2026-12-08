import { globalStyles } from '@/styles/global';
import { ScrollView } from 'react-native';
import { useState } from 'react';
import { Filtertags, SearchForm, CategorisedList } from '@/components';
import { router } from 'expo-router';

export default function searchScreen() {
  // const [activities, setActivities] = useState([])
  const [ searchString, setSearchString ] = useState('')
  const [filters, setFilters] = useState({
    smallGroup: false,
    trainedStaff: false,
    stepFree: false,
    quietEnv: false,
    communicationSupport: false,
    lowSensory: false
  })

  //This handleSearch is able to pass through the users input and the selected filter tag
  function handleSearch() {
    router.push({
      pathname: '/Results',
      params: {
        searchString: searchString,
        filters: JSON.stringify(filters)
      }
    })
  }
  
  return (
    <ScrollView style={globalStyles.container}>
      <SearchForm searchString={searchString} setSearchString={setSearchString} handleSearch={handleSearch}/>
      <Filtertags filters={filters} setFilters={setFilters}/>
      <CategorisedList />
    </ScrollView>
  );
}