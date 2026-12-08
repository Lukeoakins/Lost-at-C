import { View, Text } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { globalStyles, colors } from '@/styles/global'

export default function AppHeader() {
  return (
    <View style={globalStyles.header}>
      <Text style={globalStyles.logo}>WonderTrail</Text>
      <Ionicons name="person-outline" size={40} color={colors.text} />
    </View>
  )
}