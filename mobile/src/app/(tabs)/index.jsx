import { View, Text, StyleSheet } from 'react-native'
import { Link } from 'expo-router';
import React from 'react'
import { colors, globalStyles } from '@/styles/global';

export default function HomeScreen() {
  return (
    <View style={globalStyles.container}>
      <Text>Home</Text>
      {/* <Link href='/searchPage' style={{ fontSize: 18, color: '#007bff' }}>
        Go to Search
      </Link>
      <Link href='/savedPage' style={{ fontSize: 18, color: '#007bff' }}>
        Go to Saved
      </Link>
      <Link href='/chatPage' style={{ fontSize: 18, color: '#007bff' }}>
        Go to Chat
      </Link> */}

      </View>
  )
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: "yellow"
//   },
// });