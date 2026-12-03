import { Register, Home, Login, Search, Saved } from "./pages";
// import { Home, Login, Register, Results, Saved, Search, Account } from "./pages";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router";
import { useAuth } from "./contexts/AuthContexts";
import "./stylesheets/App.css"
import "./stylesheets/Search.css"

export default function App(){
    const { user, logout } = useAuth();
    return(
        <>
         {/* <p>{user ? `Logged in as ${user.username}` : "Not logged in"}</p>
         <button onClick={logout}>Log out</button> */}
    <Routes>

        <Route index element={<Login/>} />
        <Route path="/Register" element={<Register />} />
        
        <Route path='/' element={<Navbar />}>
            <Route index element={<Home />} />
        <Route path='search' element={<Search />}/>
        <Route path='Saved' element={<Saved />}/>

        </Route>

        <Route path='*' element={<h1>Page Not Found!</h1>} />        
    </Routes>
    </>
    )
}