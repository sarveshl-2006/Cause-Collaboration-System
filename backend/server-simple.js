const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 8081;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'DELETE']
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

// Routes
app.post('/api/tasks', (req, res) => {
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
  res.status(200).json(tasks);
});

app.post('/api/apply/:id', (req, res) => {
  const { id } = req.params;
  const { username } = req.query;
  
  const task = tasks.find(t => t.id === parseInt(id));
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  task.assignedTo = username;
  task.status = 'Applied';
  res.status(200).json(task);
});

app.get('/api/contributions', (req, res) => {
  const { username } = req.query;
  const userTasks = tasks.filter(t => t.assignedTo === username);
  res.status(200).json(userTasks);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Sample tasks loaded');
});