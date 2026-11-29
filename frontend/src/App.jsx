import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import TaskAdder from './components/TaskAdder';
import AllTasks from './pages/AllTasks'
import Today from './pages/Today';
import Completed from './pages/Completed';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Progress from './components/Progress';
import Footer from './components/Footer';

function App() {
  const today = new Date()
  const [refresh, setRefresh] = useState(0)

  const formattedDate = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  const handleChecked = () => {
    setRefresh(prev => prev + 1)
  }
  const handleTaskAdded = () => {
    setRefresh(prev => prev + 1)
  }

  return (
    <BrowserRouter>
      <NavBar />
      <div className="head">LET'S GET THIS DONE</div>
      <div className="date-time ml-20">
        <p className='font-medium'>{formattedDate}</p>
      </div>
      <div className="main-layout flex w-full gap-5">
        <div className="left-content w-[70%]">
          <TaskAdder onTaskAdding={handleTaskAdded} />
          <Routes>
            <Route
              path='/'
              element={<AllTasks refresh={refresh} handleChecked={handleChecked} />}
            />

            <Route
              path='/today'
              element={<Today />}
            />

            <Route
              path='/completed'
              element={<Completed refresh={refresh} handleChecked={handleChecked} />}
            />
          </Routes>
        </div>

        <div className="right-content w-[30%]">
          <Progress />
        </div>
      </div>
      <hr className="w-[80%] footer-divider ml-40 mt-10 mb-10"/>
      <Footer />
    </BrowserRouter>
  )
}

export default App
