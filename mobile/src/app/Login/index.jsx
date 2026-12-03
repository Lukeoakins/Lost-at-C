import React from 'react'
import { useEffect, useState } from 'react'
import { Link, useRouter } from "expo-router"
import { View, Text, TextInput, Pressable, StyleSheet, Platform } from "react-native";
import { useAuth } from '../../contexts/AuthContexts'


export default function Login(){
    const[username,setUsername] = useState("")
    const[password, setPassword] = useState("")
    const { login } = useAuth();
    const router = useRouter()

    async function handleSubmit(){
        try {
            await login(username,password) 
            router.replace("/Login")
        } catch (err) {
            console.log(err.message)
        }
    }

    return (
        <View>

            <View>
                <TextInput value={username} onChangeText={setUsername} placeholder='Username'/>
                <TextInput value={password} onChangeText={setPassword} placeholder='Password'/>
                <Pressable onPress={handleSubmit}><Text>log-in</Text></Pressable>
                <Text> if you do not have an account <Link href='/Register'>Register here</Link></Text>
            </View>
        </View>
        )
}