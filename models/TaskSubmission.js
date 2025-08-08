const taskSubmissionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task' },
  githubLink: String,
  submittedAt: Date,
  status: { type: String, enum: ['submitted', 'pending'], default: 'pending' }
});

module.exports = mongoose.model('TaskSubmission', taskSubmissionSchema); 
