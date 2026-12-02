import React from 'react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../../contexts/AuthContexts'

export default function Login(){
    const[username,setUsername] = useState("")
    const[password, setPassword] = useState("")
    const { login } = useAuth();


    function handleSubmit(e){
        e.preventDefault()
        login(username,password)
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
                <button type="submit">log-in</button>
                <p> if you do not have an account <Link to='/Register'>Register here</Link></p>
            </form>
        </div>
        )
}