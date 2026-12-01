import { useContext, useEffect, useState, createContext } from "react";

const AuthContext = createContext()

export function AuthProvider({children}){
    const[user, setUser] = useState (null)
    const[loading, setLoading] = useState(true)

    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) setUser(JSON.parse(savedUser));
        setLoading(false);
    }, []);


    function login(username,password){
        const fakeResponse = { token: "fake-token", user: { id: 1, username } } //I need to change to real token
        setUser(fakeResponse.user)
        localStorage.setItem("token", fakeResponse.token)
        localStorage.setItem("user", JSON.stringify(fakeResponse.user))
    }
    async function register(username,password) {
        const response = await fetch
        
    }
    function logout(){
        setUser(null)
        localStorage.removeItem("token")
        localStorage.removeItem("user")
    }
    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext)