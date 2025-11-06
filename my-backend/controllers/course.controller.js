import Course from '../models/course.model.js';

export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createCourse = async (req, res) => {
  try {
    const newCourse = new Course(req.body);
    const saved = await newCourse.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Failed to add course', error: err.message });
  }
};

export const bulkCreateCourses = async (req, res) => {
  try {
    const inserted = await Course.insertMany(req.body);
    res.status(201).json(inserted);
  } catch (err) {
    res.status(400).json({ message: 'Bulk insert failed', error: err.message });
  }
};
