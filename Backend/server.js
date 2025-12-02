const express = require('express');

const app = express();

const port = 3000;

app.use(express.json());


let tasks = [
    { id: 1, title: 'Set up the project structure', description: 'Create folders for routes, controllers, and models.', status: 'completed' },
    { id: 2, title: 'Design the API endpoints', description: 'Define the URLs and methods for CRUD operations.', status: 'in-progress' },
    { id: 3, title: 'Implement the create task feature', description: 'Write the code to add a new task to the list.', status: 'pending' }
];


let currentId = tasks.length;-


app.get('/tasks', (req, res) => {
  
    res.json(tasks);
});


app.get('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));

    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }
    res.json(task);
});


app.post('/tasks', (req, res) => {
    const { title, description } = req.body;

    // Basic validation to ensure a title is provided.
    if (!title) {
        return res.status(400).json({ message: 'Title is a required field' });
    }

    // Increment the ID counter to get a new unique ID.
    currentId++;

    // Create a new task object.
    const newTask = {
        id: currentId,
        title: title,
        description: description || '', // Default to an empty string if no description is provided.
        status: 'pending' // New tasks always start as 'pending'.
    };

    // Add the new task to our in-memory database.
    tasks.push(newTask);

    // Return the newly created task with a 201 Created status code.
    res.status(201).json(newTask);
});

/*
 * @route   PUT /tasks/:id
 * @desc    Update an existing task
 * @access  Public
 */
app.put('/tasks/:id', (req, res) => {
    // Find the task that needs to be updated.
    const task = tasks.find(t => t.id === parseInt(req.params.id));

    // If the task doesn't exist, return a 404 error.
    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    const { title, description, status } = req.body;

    // Update the task's properties if new values are provided in the request body.
    if (title) task.title = title;
    if (description) task.description = description;
    if (status) task.status = status;

    // Return the updated task.
    res.json(task);
});

/*
 * @route   DELETE /tasks/:id
 * @desc    Delete a task
 * @access  Public
 */
app.delete('/tasks/:id', (req, res) => {
    // Find the index of the task to delete.
    const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));

    // If the task is not found (findIndex returns -1), send a 404 error.
    if (taskIndex === -1) {
        return res.status(404).json({ message: 'Task not found' });
    }

    // Remove the task from the array using its index.
    tasks.splice(taskIndex, 1);

    // Send a success message with a 200 OK status.
    res.status(200).json({ message: 'Task successfully deleted' });
});

// Start the server and make it listen for requests on the specified port.
app.listen(port, () => {
    console.log(`Task planner backend server is running on http://localhost:${port}`);
});