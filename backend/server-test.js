const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 8080;

app.use(cors({
  origin: ['http://localhost:3000', 'https://8081-<your-environment>.premiumproject.examly.io/'],
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

app.use(express.json());

// In-memory storage
let tasks = [
  {
    id: 1,
    title: 'Beach Cleanup Drive',
    description: 'Help us clean the city beach this weekend.',
    postedBy: 'CleanCity NGO',
    assignedTo: null,
    status: 'Open'
  },
  {
    id: 2,
    title: 'Tree Plantation',
    description: 'Plant trees in the community park.',
    postedBy: 'GreenNGO',
    assignedTo: null,
    status: 'Open'
  }
];

let taskIdCounter = 3;

// API Routes
app.post('/api/tasks', (req, res) => {
  console.log('POST /api/tasks called with:', req.body);
  const { title, description, postedBy } = req.body;
  const task = {
    id: taskIdCounter++,
    title,
    description,
    postedBy,
    assignedTo: null,
    status: 'Open'
  };
  tasks.push(task);
  res.status(200).json(task);
});

app.get('/api/tasks', (req, res) => {
  console.log('GET /api/tasks called');
  res.status(200).json(tasks);
});

app.post('/api/apply/:id', (req, res) => {
  const { id } = req.params;
  const { username } = req.query;
  console.log(`POST /api/apply/${id} called with username: ${username}`);
  
  const task = tasks.find(t => t.id === parseInt(id));
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  task.assignedTo = username;
  task.status = 'Applied';
  res.status(200).json(task);
});

app.put('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, postedBy } = req.body;
  console.log(`PUT /api/tasks/${id} called with:`, req.body);
  
  const taskIndex = tasks.findIndex(t => t.id === parseInt(id));
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  tasks[taskIndex] = {
    ...tasks[taskIndex],
    title: title || tasks[taskIndex].title,
    description: description || tasks[taskIndex].description,
    postedBy: postedBy || tasks[taskIndex].postedBy
  };
  
  res.status(200).json(tasks[taskIndex]);
});

app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  console.log(`DELETE /api/tasks/${id} called`);
  
  const taskIndex = tasks.findIndex(t => t.id === parseInt(id));
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  const deletedTask = tasks.splice(taskIndex, 1)[0];
  res.status(200).json({ message: 'Task deleted successfully', task: deletedTask });
});

app.get('/api/contributions', (req, res) => {
  const { username } = req.query;
  console.log(`GET /api/contributions called with username: ${username}`);
  const userTasks = tasks.filter(t => t.assignedTo === username);
  res.status(200).json(userTasks);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Available endpoints:');
  console.log('POST   http://localhost:8080/api/tasks');
  console.log('GET    http://localhost:8080/api/tasks');
  console.log('PUT    http://localhost:8080/api/tasks/:id');
  console.log('DELETE http://localhost:8080/api/tasks/:id');
  console.log('POST   http://localhost:8080/api/apply/:id?username=name');
  console.log('GET    http://localhost:8080/api/contributions?username=name');
});