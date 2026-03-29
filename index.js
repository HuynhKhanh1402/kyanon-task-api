const express = require('express');
const app = express();

app.use(express.json());

// In-memory storage for tasks
let tasks = [];
let currentId = 1;

// Create new task (POST /tasks)
app.post('/tasks', (req, res) => {
    const { title}  = req.body;

    if (!title) {
        return res.status(400).json({ message: 'Title is required' });
    }

    const newTask = {
        id: currentId++,
        title: title,
        completed: false
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// Get all tasks (GET /tasks)
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// Get task by id (GET /tasks/:id)
app.get('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
});


// Update task (PUT /tasks/:id)
app.put('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title, completed } = req.body;

    const task = tasks.find(t => t.id === id);
    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    if (title !== undefined) {
        task.title = title;
    }
    if (completed !== undefined) {
        task.completed = completed;
    }

    res.json(task);
});

// Delete task (DELETE /tasks/:id)
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === id);
    
    if (taskIndex === -1) {
        return res.status(404).json({ message: "Task not found" });
    }
    
    tasks.splice(taskIndex, 1);
    res.json({ message: "Task deleted successfully" });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});