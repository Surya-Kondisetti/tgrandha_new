import mongoose from 'mongoose';

const freeCourseSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String
  },
  rating: {
    type: Number,
    default: 0
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  lessons: {
    type: Number,
    default: 0
  },
  author: {
    type: String
  }
});

const FreeCourse = mongoose.model('FreeCourse', freeCourseSchema);
export default FreeCourse;
