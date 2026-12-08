import React from 'react'
import { useEffect, useState } from 'react'
import { Link, useRouter } from "expo-router"
import { View, Text, TextInput, Pressable, StyleSheet, Platform } from "react-native";
import { useAuth } from '../../contexts/AuthContexts'
import { globalStyles } from "../../constants/appTheme"

export default function Home() {
    return (
        <View >
        <Link href='/Login'>Login</Link>
        <Text>Home Page</Text>
        <Link href='/Results'>Result</Link>
        </View>
    )
}