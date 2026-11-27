import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'
import './TodoList.css'

const API_URL = 'http://localhost:3002/task'

const TodoList = ({refresh}) => {
    const [task, setTask] = useState([])
    const [isChecked, setIsChecked] = useState(false);

    const handleChange = (e) => {
        setIsChecked(e.target.checked);
    };

    const getData = async () => {
            try {
                const response = await axios.get(API_URL)
                setTask(response.data)
                console.log(response.data)
            }
            catch (e) {
                console.log(e)
            }
        }

    useEffect(() => {
        getData()
    }, [])

    useEffect(() => {
        getData()
    }, [refresh])

    return (
        <div>
            <div>
                <p className='font-black ml-13.5 mt-6 text-xl'>TO DO ({task.length})</p>
            </div>
            <div className="task-list">
                {task.filter(item => item.completed === false).map(item => (
                    <div key={item.id} className='w-[65%] h-20 todo-card ml-13.5 mt-3.5 bg-amber-50 flex gap-6'>
                        <label>
                            <input
                            className='w-8 h-8 cursor-pointer ml-5 mt-5'
                                type="checkbox"
                                checked={isChecked}
                                onChange={handleChange}
                            />
                        </label>
                        <div className='cover flex flex-col'>
                        <p className='title mt-2.5 font-medium'>{item.title}</p>
                        <p className='date'>{item.id}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default TodoList
