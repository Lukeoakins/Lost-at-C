import React from 'react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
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
        <div>

            <form onSubmit={handleSubmit}>
                <label>
                <input type='text' value={username} onChange={(e) => setUsername(e.target.value)} />
                </label>
                <label>
                <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} />
                </label>
                <label>
                    <input type='date' value={dob} onChange={(e) => setdob(e.target.value)} />
                </label>
                <button type="submit">Register</button>
                <p>Already have an account? <Link to='/'>Log-in here</Link></p>
            </form>
        </div>
        )
}