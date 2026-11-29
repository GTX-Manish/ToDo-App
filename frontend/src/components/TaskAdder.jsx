import React, { useEffect, useState } from 'react'
import './TaskAdder.css'
import axios from 'axios'

const TaskAdder = ({onTaskAdding}) => {
    const [task, setTask] = useState('');
    const [isActive, setIsActive] = useState(false);
    // const [tasks, setTasks] = useState([]);
    const API_URL = 'http://localhost:3002/task'

    const handleAdd = async () => {

        if (task.trim() === "") return;

        const newTask = {
            title: task,
            completed: false,
            id: Date.now()
        }

        const response = await fetch('http://localhost:3002/tasks/upload', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newTask)
        });

        setTask('')
        onTaskAdding();

        // setTasks(prevTasks => [...prevTasks, newTask])
    }

    return (
        <div className='adder mt-10 ml-20'>
            <input onChange={(e) => { setTask(e.target.value) }} placeholder='Type your ask here...' className='inp-txt mt-3' type="text" name='task' value={task} />
            <button className='add-btn mt-3' onClick={handleAdd}>ADD</button>
        </div>
    )
}

export default TaskAdder
