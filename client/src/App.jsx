import { Register } from "./pages";
// import { Home, Login, Register, Results, Saved, Search, Account } from "./pages";
import { Route, Routes } from "react-router";

export default function App(){
    return(
    <Routes>
        <Route index element={<Register/>} />
    </Routes>
    )
}