import mongoose from 'mongoose';

const curriculumItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String },
  videoUrl: { type: String }
});

export default curriculumItemSchema;
