import React from 'react'
import './NavBar.css'
import { NavLink } from 'react-router-dom'

const NavBar = () => {
    return (
        <div className='nav'>
            <div className="header">DO IT!</div>
            <div className="clicks">
                <NavLink to='/' className={({ isActive }) => isActive ? 'tasks active' : 'tasks'}>TASKS</NavLink>
                <NavLink to='/today' className="today">TODAY</NavLink>
                <NavLink to='/completed' className="completed">COMPLETED</NavLink>
            </div>
            <button className="add">ADD TASK +</button>
        </div>
    )
}

export default NavBar
