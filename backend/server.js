const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = 3001;

app.use(cors({
  origin: ['http://localhost:3000', 'https://8081-<your-environment>.premiumproject.examly.io/'],
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

app.use(express.json());
app.use('/api', taskRoutes);

mongoose.connect('mongodb://127.0.0.1:27017/cause_collaboration', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).catch(err => {
  console.log('MongoDB connection error:', err);
  console.log('Make sure MongoDB is running on your system');
});

mongoose.connection.on('connected', async () => {
  console.log('Connected to MongoDB');
  
  // Add sample data if no tasks exist
  const Task = require('./models/Task');
  const taskCount = await Task.countDocuments();
  if (taskCount === 0) {
    await Task.create([
      {
        id: 1,
        title: 'Beach Cleanup Drive',
        description: 'Help us clean the city beach this weekend.',
        postedBy: 'CleanCity NGO',
        status: 'Open'
      },
      {
        id: 2,
        title: 'Tree Plantation',
        description: 'Plant trees in the community park.',
        postedBy: 'GreenNGO',
        status: 'Open'
      }
    ]);
    console.log('Sample tasks created');
  }
});

mongoose.connection.on('error', (err) => {
  console.log('MongoDB error:', err);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});