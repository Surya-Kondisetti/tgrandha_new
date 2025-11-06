import mongoose from 'mongoose';
import curriculumItemSchema from './curriculumItem.model.js';

const courseSchema = new mongoose.Schema({
  _id: { type: String },
  title: { type: String, required: true },
  description: String,
  price: Number,
  image: String,
  attendees: String,
  companies: [String],
  curriculum: [curriculumItemSchema],
  requirements: [String],
  features: [String],
  duration: String,
  category: String,
  rating: Number,
  lessons: Number,
  author: String,
  originalPrice: Number,
  level: String,
  tags: [String],
  durationHours: Number
});

const Course = mongoose.model('Course', courseSchema);
export default Course;
