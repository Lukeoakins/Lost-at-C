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
      <Pressable onPress={handleSubmit} style={({ pressed }) => [globalStyles.logoutButton,{ marginTop: "100%", marginLeft: "10%", backgroundColor: "red"},pressed && { opacity: 0.6 },]} ><Text style={{color:"white"}}>LOG-OUT</Text></Pressable>
    </View>
    </>
  )
}
