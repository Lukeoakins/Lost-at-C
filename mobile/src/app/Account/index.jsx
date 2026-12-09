import React from 'react'
import { Pressable, View, Text } from 'react-native'
import { useAuth } from '../../contexts/AuthContexts'
import { useRouter } from 'expo-router'
import { globalStyles } from '../../constants/appTheme'

export default function Account() {

  const {logout} = useAuth()
  const router = useRouter()
  async function handleSubmit(){
    try {
        await logout() 
        router.replace("/Login")
    } catch (err) {
        console.log(err.message)
    }
}
  return (
    <>
    <View>
      <Pressable onPress={handleSubmit} style={({ pressed }) => [globalStyles.button,{ marginTop: 30, marginLeft:130},pressed && { opacity: 0.6 },]} ><Text>LOG-OUT</Text></Pressable>
    </View>
    </>
  )
}
