import React from 'react'
import './NavBar.css'

const NavBar = () => {
    return (
        <div className='nav'>
            <div className="header">DO IT!</div>
            <div className="clicks">
                <button className="tasks">TASKS</button>
                <button className="today">TODAY</button>
                <button className="completed">COMPLETED</button>
            </div>
            <button className="add">ADD TASK +</button>
        </div>
    )
}

export default NavBar
