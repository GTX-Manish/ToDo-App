import React from 'react'

const TaskCard = ({ item, handleChange}) => {
    return (
        <div>
            <div className='w-[85%] h-20 todo-card ml-20 mt-3.5 bg-amber-50 flex gap-6'>
                <label>
                    <input
                        className='w-8 h-8 cursor-pointer ml-5 mt-5'
                        type="checkbox"
                        checked={item.completed}
                        onChange={(e) => {handleChange(item.id, e.target.checked)}}
                    />
                </label>
                <div className='cover flex flex-col'>
                    <p className='title mt-2.5 font-medium'>{item.title}</p>
                    <p className='date'>{new Date(item.id).toLocaleString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                    })}</p>
                </div>
            </div>
        </div>
    )
}

export default TaskCard