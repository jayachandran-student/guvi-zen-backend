 const attendanceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: String,
  status: { type: String, enum: ['present', 'absent'] }
});

module.exports = mongoose.model('Attendance', attendanceSchema);

