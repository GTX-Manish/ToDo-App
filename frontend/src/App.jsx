import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import TaskAdder from './components/TaskAdder';
import TodoList from './components/TodoList';

function App() {
  const today = new Date()
  const [refresh, setRefresh] = useState(0)

  const formattedDate = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  const handleTaskAdded = () => {
    setRefresh(prev => prev + 1)
  }

  return (
    <>
      <NavBar />
      <div className="head">LET'S GET THIS DONE</div>
      <div className="date-time ml-13.5">
        <p className='font-medium'>{formattedDate}</p>
      </div>

      <TaskAdder onTaskAdding={handleTaskAdded}/>

      <TodoList refresh={refresh}/>
    </>
  )
}

export default App
