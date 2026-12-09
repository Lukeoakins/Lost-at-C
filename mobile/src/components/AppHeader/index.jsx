import { View, Text, Pressable } from 'react-native'
import { Link } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { globalStyles, colors } from '@/styles/global'

export default function AppHeader() {
  return (
    <View style={globalStyles.header}>
      <Text style={globalStyles.logo}>WonderTrail</Text>

      <Link href="/Login" asChild>
        <Pressable hitSlop={10} accessibilityRole="button" accessibilityLabel="Log in">
          <Ionicons name="person-outline" size={40} color={colors.text} />
        </Pressable>
      </Link>
    </View>
  )
}