import { View, FlatList, Text, StyleSheet } from 'react-native'
import { EventCards, SearchForm, FilteredActivities } from '../../components'
import { Stack, useLocalSearchParams } from 'expo-router'
import { useState, useEffect } from 'react'
import AppHeader from '@/components/AppHeader'
import { globalStyles, colors } from '@/styles/global'

export default function ResultsScreen() {
  const { searchString, filters: filtersParam } = useLocalSearchParams();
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

  const filteredActivities = FilteredActivities(
      activities,
      searchString ?? '',
      filters
  );

  return (
    <View style={[globalStyles.container, styles.wrap]}>
      <Stack.Screen
        options={{
          header: () => (
            <View style={{ backgroundColor: colors.background, paddingTop: 60, paddingHorizontal: 20, paddingBottom: 8 }}>
              <AppHeader />
            </View>
          ),
        }}
      />

      {searchString ? (
        <View style={styles.searchPill}>
          <Text style={styles.searchText}>{searchString}</Text>
        </View>
      ) : null}

      <FlatList
        data={filteredActivities}
        keyExtractor={(item) => item.activity_id.toString()}
        renderItem={({ item }) => (
          <View style={styles.cardGap}>
            <EventCards event={item} />
          </View>
        )}
        ListEmptyComponent={<Text>No activities found.</Text>}
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 40 }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { flex: 1, paddingHorizontal: 16, backgroundColor: colors.background },
  searchPill: {
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 12,
    marginVertical: 20,
  },
  searchText: { fontSize: 20, color: colors.text, fontFamily: 'Nunito_700Bold' },
  cardGap: { marginBottom: 40 },
})
