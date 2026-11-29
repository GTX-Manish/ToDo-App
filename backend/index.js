import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'

const app = express()
const PORT = 3002

try {
    await mongoose.connect('mongodb://172.20.128.1:27017/todo')
}
catch (e) {
    console.log("Couln't connect to the DB: ", e)
}

const taskSchema = new mongoose.Schema({
    title: {type: String, required: true, trim: true},
    completed: {type: Boolean, default: false},
    id: {type: Number, required: true, unique: true}
})

const Task = new mongoose.model('Task', taskSchema);

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173'
}))

app.get('/task', async (req, res) => {
    try {
        const tasks = await Task.find();
        return res.json(tasks)
    }
    catch (e) {
        return res.status(500).json({success: false, message: "Failed to fetch tasks"})
    }
    
})

app.delete('/task/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const deleteTask = Task.findOneAndDelete({id: id});

        if(!deleteTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found, please reload"
            })
        }

        return res.status(201).json({
            success: true,
            message: "Task successfully deleted"
        })
    }
    catch (e) {
        return res.status(500).json({
            success: false,
            message: "Couldn't process the request"
        })
    }
})

app.post('/tasks/upload', async (req, res) => {
    const task = req.body
    const tasky = new Task(task)
    try{
        await tasky.save()
        console.log("Task successfully saved!")
        return res.status(201).json({success: true, message: "Task added successfully"})
        
    }
    catch (e) {
        console.log("Error:", e);
        return res.status(500).json({success: false, message: "Failed to save task"})
    }
    
})

app.patch('/task/:id', async (req, res) => {
    const id = parseInt(req.params.id)

    try {
        const data = await Task.findOne({id: id})
        if(!data) return res.status(404).json({
            success: false,
            message: "Could not find the task, please refresh the page"
        })

        data.completed = req.body.completed;

        await data.save()

        return res.status(201).json({
            success: true,
            message: "Task updated successfully",
            task: data
        })
    }
    catch (e) {
        return res.status(404).json({
            success: false,
            message: "Invalid task, please refresh the page"
        })
    }

})

app.listen(PORT);