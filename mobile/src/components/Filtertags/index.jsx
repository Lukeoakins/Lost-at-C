import { useState, useEffect } from 'react'
import { Text, View, FlatList, Pressable } from 'react-native'

const preferenceOptions = [
  { id: 1, key: 'quietEnv', tag: 'Quiet Environment' },
  { id: 2, key: 'lowSensory', tag: 'Low Sensory Environment' },
  { id: 3, key: 'stepFree', tag: 'Step-Free Access' },
  { id: 4, key: 'trainedStaff', tag: 'Trained Staff' },
  { id: 5, key: 'communicationSupport', tag: 'Communication Support' },
  { id: 6, key: 'smallGroup', tag: 'Small Group' }
]

export default function Filtertags({ filters, setFilters }) {

  const togglePreferences = (key) => {
    setFilters(previousFilters => ({
      ...previousFilters,
      [key]: !previousFilters[key]
    }))
  }

  return (
    <View>
      <FlatList
        data={preferenceOptions}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable onPress={() => togglePreferences(item.key)}>
            <Text>
              {filters[item.key] ? '✓' : '+'} {item.tag}
            </Text>
          </Pressable>
        )}
      />
    </View>
  )
}