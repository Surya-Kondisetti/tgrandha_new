import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobileNumber: { type: String, required: true },
  passwordHash: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  position: String,
  profilePicture: String,
  skills: [String],
  rank: Number,
  stars: Number,
  badges: Number,
  courses: [{ title: String, progress: Number, completed: Number, total: Number, image: String }],
  tasksCompleted: [{ month: String, value: Number }]
});

export default mongoose.model('User', userSchema);
