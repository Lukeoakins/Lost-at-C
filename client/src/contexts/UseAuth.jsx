import { useContext, useEffect, useState, createContext } from "react";

const AuthContext = createContext()

function AuthProvider(){
    const[user, setUser] = useState (null)


    function login(username,password){
        const fakeResponse = { token: "fake-token", user: { id: 1, username } } //I need to change to real token
        setUser(fakeResponse.user)
        localStorage.setItem("token", fakeResponse.token)
    }
    function logout(){
        setUser(null)
        localStorage.removeItem("token")
        localStorage.removeItem("user")
    }
}