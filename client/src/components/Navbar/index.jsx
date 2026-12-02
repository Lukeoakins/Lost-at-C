import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'


export default function Navbar() {

  return (
    <div>
        <ul>
            <nav id='navbar'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/search">Search</NavLink>
                <NavLink to="/saved">Saved</NavLink>
                <NavLink to="/chat">Chat</NavLink>
            </nav>
        </ul>
        <Outlet />
    </div>
)
}
