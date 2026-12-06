import React, { useState, useEffect } from 'react';
import { Text, View, FlatList, TouchableOpacity } from 'react-native';

export default function Filtertags() {


  const [preferences, setPreferences] = useState([])
  const fetchPreference = async () => {
    const response = await fetch('https://lost-at-c.onrender.com/users/preferences')
    const preferenceData = await response.json()
    setPreferences(preferenceData.results)
    //  setPreferences(
    //     preferenceData.results.map((item) => ({
    //       ...item,
    //       checked: false,
    //     }))
    //   )
  }

  useEffect(() => {
    fetchPreference()
  }, [])

  const togglePreferences = (key) => {
    setPreferences(previousData =>
      previousData.map(item => ({
        ...item,
        [key]: !item[key]
      }))
    );
  };

  return (
    <View>
      <FlatList
        data={preferences}
        keyExtractor={(item) => item.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => togglePreferences(item)}>
            <Text>
              {item.checked ? '-' : '+'} {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      
    </View>
  );
}
