import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { CiHome , CiSearch, CiHeart, CiChat1 } from "react-icons/ci";
import './style.css'



export default function Navbar() {

  return (
    <main>
        <ul>
            <nav id='navbar'>
                <NavLink to="/"> 
                    <CiHome className='icon'/> 
                    Home
                </NavLink>
                <NavLink to="/search">
                    <CiSearch className='icon'/>
                    Search
                </NavLink>
                <NavLink to="/saved">
                    <CiHeart className='icon'/>
                    Saved
                </NavLink>
                <NavLink to="/chat">
                    <CiChat1 className='icon' />
                    Chat
                </NavLink>
            </nav>
        </ul>
        <Outlet />
    </main>
)
}
