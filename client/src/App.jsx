import { Register } from "./pages";
// import { Home, Login, Register, Results, Saved, Search, Account } from "./pages";
import { Route, Routes } from "react-router";
import { useAuth } from "./contexts/AuthContexts";

export default function App(){
    const { user, logout } = useAuth();
    return(
        <>
        <p>{user ? `Logged in as ${user.username}` : "Not logged in"}</p>
        <button onClick={logout}>Log out</button>
    <Routes>
        <Route index element={<Register/>} />
    </Routes>
    </>
    )
}