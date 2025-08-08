 const topicSchema = new mongoose.Schema({
  title: String,
  batch: String,
  date: String,
  mentor: String
});

module.exports = mongoose.model('Topic', topicSchema);
