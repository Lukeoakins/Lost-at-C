import React from 'react'
import { useEffect, useState } from 'react'
import { Link, useRouter } from 'expo-router'
import { View, Text, TextInput, Pressable, StyleSheet, Platform } from "react-native";
import { useAuth } from '../../contexts/AuthContexts'
import { globalStyles } from '../../constants/appTheme';



export default function Register(){
    const[username,setUsername] = useState("")
    const[password, setPassword] = useState("")
    const[dob, setdob] = useState("")
    const { register } = useAuth();
    const router = useRouter()


    async function handleSubmit(){
        try {
            await register(username,password,dob) 
            router.replace("/Login")
        } catch (err) {
            console.log(err.message)
        }

    }
    return (
        <>
        <View>
            <View className='logoContainer'>
            <Text className='logo'>SENDsearch</Text>
            </View>

            <View>
                <View className='inputForms'>
                    <View className='usernameForm'>
                    <TextInput value={username} placeholder='Username' onChangeText={setUsername} style={[globalStyles.input,{ marginTop: 300}]} />
                    </View>
                    <View className='passwordForm'>
                    <TextInput value={password} placeholder='Password' onChangeText={setPassword}  style={[globalStyles.input,{ marginTop: 30}]} secureTextEntry/>
                    </View>
                
                    {/* <label className='dateForm'>
                        <input type='date' value={dob} onChange={(e) => setdob(e.target.value)} />
                    </label> */}
                </View>
                <Pressable onPress={handleSubmit} style={({ pressed }) => [globalStyles.button,{ marginTop: 30, marginLeft:130},pressed && { opacity: 0.6 },]} secureTextEntry><Text>Register</Text></Pressable>
                <Text>Already have an account? <Link href='/Login'>Log-in here</Link></Text>
                
            </View>
        </View>
        </>
        )
}