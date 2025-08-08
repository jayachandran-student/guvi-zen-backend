 const mentorshipSchema = new mongoose.Schema({
  mentorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: Date,
  notes: String
});

module.exports = mongoose.model('Mentorship', mentorshipSchema);
