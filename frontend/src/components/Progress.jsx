import React from 'react'
import './Progress.css'
const Progress = () => {
     const totalTasks = 10;
    const completedTasks = 6;

    const percentage = totalTasks === 0
        ? 0
        : (completedTasks / totalTasks) * 100;
  return (
     <div className="progress-card w-[84%] h-35 p-5 rounded-xl">
        <div className="progress-text flex gap-40">

            <p className="progress-title mt-3 font-black">YOUR PROGRESS</p>
            <p className="progress-text mt-3 text-sm font-bold">
                {completedTasks} / {totalTasks}
            </p>
        </div>

            <div className="progress-track w-[90%] h-6 mt-5 ml-3.5 overflow-hidden">
                <div
                    className="progress-fill h-full"
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
  )
}

export default Progress;