 const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  batch: String,
  assignedDate: Date,
  dueDate: Date
});

module.exports = mongoose.model('Task', taskSchema);

