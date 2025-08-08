 const codekataSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  problemsSolved: Number,
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Codekata', codekataSchema);

