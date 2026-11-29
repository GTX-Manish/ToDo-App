import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'
import './AllTasks.css'
import TaskCard from '../components/TaskCard'
import api from '../api'
import useTasks from '../hooks/useTasks'

const AllTasks = ({ refresh, handleChecked }) => {
    const { tasks, updateTask } = useTasks(refresh, handleChecked);

    const todoTasks = tasks.filter(item => !item.completed);
    const completedTasks = tasks.filter(item => item.completed);

    return (
        <div>
            <div>
                <p className='font-black ml-20 mt-6 text-xl'>TO DO ({todoTasks.length})</p>
            </div>
            <div className="task-list">
                {todoTasks.map(item => (
                    <TaskCard key={item.id} handleChange={updateTask} item={item}/>
                ))}
            </div>

            <div>
                <p className='font-black ml-13.5 mt-6 text-xl'>COMPLETED ({completedTasks.length})</p>
            </div>
            <div className="task-list">
                {completedTasks.map(item => (
                    <TaskCard key={item.id} handleChange={updateTask} item={item}/>
                ))}
            </div>
        </div>
    )
}

export default AllTasks
