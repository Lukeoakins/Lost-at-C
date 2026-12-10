import { View, Text, Pressable, StyleSheet } from 'react-native'
import { Link } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

export default function AppHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>WonderTrail</Text>

      <Link href="/Account" asChild>
        <Pressable hitSlop={10} accessibilityRole="button" accessibilityLabel="Account">
          <Ionicons name="person-outline" size={40} color="#194988" />
        </Pressable>
      </Link>
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: 32,
    fontFamily: 'LilitaOne_400Regular',
    color: '#FFAD14',
    textShadowColor: '#8a4b00',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
})