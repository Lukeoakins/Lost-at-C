import { useContext, useEffect, useState, createContext } from "react";
import * as SecureStore from "expo-secure-store";
const AuthContext = createContext()

export function AuthProvider({children}){
    const API = process.env.EXPO_PUBLIC_API_URL;
    const[user, setUser] = useState (null)
    const[loading, setLoading] = useState(true)

    useEffect(() => {
    async function checkToken() {
    const token = await SecureStore.getItemAsync("token");
    if (!token) {
    setLoading(false);
    return;
    }

    try {
    const response = await fetch(`${API}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error();
    const data = await response.json();
    setUser(data.user);
    } catch {
    await SecureStore.deleteItemAsync("token");
    } finally {
    setLoading(false);
    }
}

checkToken();
}, []);


    async function login(username,password){
        const response = await fetch(`${API}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        })
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Login failed");
        setUser(data.user)
        await SecureStore.setItemAsync("token", data.token)
        await SecureStore.setItemAsync("user", JSON.stringify(data.user))
    }
    async function register(username, password, dob) {
    const response = await fetch(`${API}/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, dob }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Registration failed");
    return data
}   

    async function logout(){
        setUser(null)
        await SecureStore.deleteItemAsync("token")
        await SecureStore.deleteItemAsync("user")
    }
    return (
        <AuthContext.Provider value={{ user, login, logout, register, loading }}>
            {children}
        </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext)