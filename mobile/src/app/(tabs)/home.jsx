import React from 'react'
import { useEffect, useState } from 'react'
import { Link, useRouter } from "expo-router"
import { View, Text, TextInput, Pressable, StyleSheet, Platform } from "react-native";
import { useAuth } from '../../contexts/AuthContexts'
import { globalStyles } from "../../constants/appTheme"

export default function Home() {
    return (
        <>
        <TextInput href='/Login'>Login</TextInput>
        <Text>Home Page</Text>
        <TextInput href='/Results'>Result</TextInput>
        </>
    )
}