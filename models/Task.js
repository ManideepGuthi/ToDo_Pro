const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  tags: [String],
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Low',
  },
  status: {
    type: String,
    enum: ['pending', 'completed'],
    default: 'pending',
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  // Optional link of a task to a room
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
    required: false,
  },
  // Optional deadline for the task
  deadline: {
    type: Date,
    required: false,
  },
  // Optional attachment metadata
  attachment: {
    fileName: { type: String },
    filePath: { type: String },
    mimetype: { type: String },
  },
  completedAt: Date,
}, {
  timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' }
});

module.exports = mongoose.model('Task', taskSchema);