const capstoneSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  frontendRepo: String,
  backendRepo: String,
  deployedFrontend: String,
  deployedBackend: String
});

module.exports = mongoose.model('Capstone', capstoneSchema);
