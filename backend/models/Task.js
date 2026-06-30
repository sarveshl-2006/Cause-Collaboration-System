const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  postedBy: { type: String, required: true },
  assignedTo: { type: String, default: null },
  status: { type: String, default: 'Open' }
});

module.exports = mongoose.model('Task', taskSchema);