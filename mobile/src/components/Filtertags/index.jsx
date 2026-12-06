import React, { useState, useEffect } from 'react';
import { Text, View, FlatList, TouchableOpacity, SectionList } from 'react-native';
import { Link } from 'expo-router';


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

      {/* <SectionList> */}
        <Text>SEND Accessibility</Text>
        <Link href='/quietspacePage'>
          Quiet Space
        </Link>
        <Link href='/sensoryenvPage'>
          Sensory Environment
        </Link>
        <Link href='/physAccessPage'>
          Physical Accessibility
        </Link>
        <Link href='/stfTrain&AwarePage'>
          Staff Training & SEND Awareness
        </Link>
        <Link href='/communicate&learnSuppPage'>
          Communication & Learning Support
        </Link>
        <Link href='/groupSet&SupPage'>
          Group Setting & Supervision
        </Link>
      {/* </SectionList> */}

    </View>
  );
}
