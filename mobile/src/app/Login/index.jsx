import React from 'react'
import { useEffect, useState } from 'react'
import { Link, useRouter } from "expo-router"
import { View, Text, TextInput, Pressable, StyleSheet, Platform } from "react-native";
import { useAuth } from '../../contexts/AuthContexts'
import { globalStyles } from "../../constants/appTheme"


export default function Login(){
    const[username,setUsername] = useState("")
    const[password, setPassword] = useState("")
    const { login } = useAuth();
    const router = useRouter()

    async function handleSubmit(){
        try {
            await login(username,password) 
            router.replace("/Home")
        } catch (err) {
            console.log(err.message)
        }
    }

    return (
        <View>

            <View>
                <TextInput value={username} onChangeText={setUsername} placeholder='Username' placeholderTextColor="#666" style={[globalStyles.input,{marginTop: 300}]} />
                <TextInput value={password} onChangeText={setPassword} placeholder='Password' placeholderTextColor="#666" style={[globalStyles.input,{marginTop: 50}]} secureTextEntry />
                <Pressable onPress={handleSubmit} style={({ pressed }) => [globalStyles.button,{ marginTop: 30, marginLeft:130},pressed && { opacity: 0.6 },]}><Text>log-in</Text></Pressable>
                <Text style={{marginTop:30 }}> if you do not have an account <Link href='/Register'>Register here</Link></Text>
                <Link href="/home">home here</Link>            
            </View>
        </View>
        )
}