import { useContext, useEffect, useState, createContext } from "react";

const AuthContext = createContext()

export function AuthProvider({children}){
    const[user, setUser] = useState (null)
    const[loading, setLoading] = useState(true)

    useEffect(() => {
    async function checkToken() {
    const token = localStorage.getItem("token");
    if (!token) {
    setLoading(false);
    return;
    }

    try {
    const response = await fetch("/users/me", {
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error();
    const data = await response.json();
    setUser(data.user);
    } catch {
    localStorage.removeItem("token");
    } finally {
    setLoading(false);
    }
}

checkToken();
}, []);


    async function login(username,password){
        const response = await fetch("/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        })
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Login failed");
        setUser(data.user)
        localStorage.setItem("token", data.token)
        localStorage.setItem("user", JSON.stringify(data.user))
    }
    async function register(username, password, dob) {
    const response = await fetch("/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, dob }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Registration failed");
    return data
}   

    function logout(){
        setUser(null)
        localStorage.removeItem("token")
        localStorage.removeItem("user")
    }
    return (
        <AuthContext.Provider value={{ user, login, logout, register, loading }}>
            {children}
        </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext)