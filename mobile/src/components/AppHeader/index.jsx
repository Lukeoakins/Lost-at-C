import { View, Text, Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { globalStyles,colors } from '../../constants/appTheme'
import { useRouter } from 'expo-router'

export default function AppHeader() {
  const router = useRouter()
  return (
    <View style={globalStyles.header}>
      <Text style={globalStyles.logo}>WonderTrail</Text>
      <Pressable onPress={() => router.push("/Account")}>
        <Ionicons name="person-outline" size={40} color={colors.text} />
      </Pressable>
    </View>
  )
}