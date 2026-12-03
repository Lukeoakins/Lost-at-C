import React from 'react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { View, Text, TextInput, Pressable, StyleSheet, Platform } from "react-native";
import { useAuth } from '../../contexts/AuthContexts'



export default function Register(){
    const navigate = useNavigate();
    const[username,setUsername] = useState("")
    const[password, setPassword] = useState("")
    const[dob, setdob] = useState("")
    const { register } = useAuth();


    async function handleSubmit(e){
        e.preventDefault()
        try {
            await register(username,password,dob) 
            navigate("/")
        } catch (err) {
            console.log(err.message)
        }

    }
    return (
        <>
        <view>
            <view className='logoContainer'>
            <h1 className='logo'>SENDsearch</h1>
            </view>

            <form onSubmit={handleSubmit}>
                <view className='inputForms'>
                    <label className='usernameForm'>
                    <input type='text' value={username} placeholder='Username' onChange={(e) => setUsername(e.target.value)} />
                    </label>
                    <label className='passwordForm'>
                    <input type='password' value={password} placeholder='Password' onChange={(e) => setPassword(e.target.value)} />
                    </label>
                
                    {/* <label className='dateForm'>
                        <input type='date' value={dob} onChange={(e) => setdob(e.target.value)} />
                    </label> */}
                </view>
                <button type="submit">Register</button>
                <p>Already have an account? <Link to='/'>Log-in here</Link></p>
                
            </form>
        </view>
        </>
        )
}