
import { StyleSheet, ScrollView } from 'react-native';
import { useState } from 'react';
import { SearchForm, CategorisedList } from '@/components';
import { router } from 'expo-router';

export default function SearchScreen() {
  const [searchString, setSearchString] = useState('');

  // Navigate to Results with the user's search
  function handleSearch() {
    router.push({
      pathname: '/Results',
      params: {
        searchString: searchString,
        filters: JSON.stringify({
          smallGroup: false,
          trainedStaff: false,
          stepFree: false,
          quietEnv: false,
          communicationSupport: false,
          lowSensory: false
        })
      }
    });
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <SearchForm
        searchString={searchString}
        setSearchString={setSearchString}
        handleSearch={handleSearch}
      />

      <CategorisedList />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#BEDBFA',
  },
  content: {
    paddingHorizontal: 9,
    paddingTop: 16,
    paddingBottom: 40,
  },
});
