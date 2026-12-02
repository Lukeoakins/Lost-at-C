import { Register, Login } from "./pages";
import { Route, Routes } from "react-router";
import { useAuth } from "./contexts/AuthContexts";
import "./stylesheets/App.css"

export default function App(){
    const { user, logout } = useAuth();
    return(
        <>
        {/* <p>{user ? `Logged in as ${user.username}` : "Not logged in"}</p>
        <button onClick={logout}>Log out</button> */}
    <Routes>
        <Route index element={<Login/>} />
        <Route path="/Register" element={<Register />} />
    </Routes>
    </>
    )
}