import React, { useEffect, useState } from 'react'
import api from '../api';
import TaskCard from '../components/TaskCard';
import useTasks from '../hooks/useTasks';
import './Completed.css'


const Completed = ({ refresh, handleChecked }) => {
    const { tasks, updateTask } = useTasks(refresh, handleChecked)

    const completedTasks = tasks.filter(item => item.completed);

  return (
    <div>
      <div>
        <p className='font-black ml-20 mt-6 text-xl'>COMPLETED!</p>
      </div>
      <div className="complete-list">
                {completedTasks.map(item => (
                    <TaskCard key={item.id} handleChange={updateTask} item={item}/>
                ))}
            </div>
    </div>
  )
}

export default Completed
