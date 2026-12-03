import React from 'react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { View, Text, TextInput, Pressable, StyleSheet, Platform } from "react-native";
import { useAuth } from '../../contexts/AuthContexts'


export default function Login(){
    const[username,setUsername] = useState("")
    const[password, setPassword] = useState("")
    const { login } = useAuth();


    async function handleSubmit(e){
        e.preventDefault()
        try {
            await login(username,password) 
            navigate("/")
        } catch (err) {
            console.log(err.message)
        }
    }

    return (
        <View>

            <View>
                <TextInput value={username} onChangeText={setUsername} />
                <TextInput value={password} onChangeText={setPassword} />
                <Pressable onPress={handleSubmit}>log-in</Pressable>
                <Text> if you do not have an account <Link to='/Register'>Register here</Link></Text>
            </View>
        </View>
        )
}