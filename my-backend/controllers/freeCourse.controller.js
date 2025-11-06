import FreeCourse from '../models/freeCourse.model.js';

export const getFreeCourses = async (req, res) => {
  const freeCourses = await FreeCourse.find();
  res.json(freeCourses);
};

export const createFreeCourse = async (req, res) => {
  const freeCourse = new FreeCourse(req.body);
  await freeCourse.save();
  res.status(201).json(freeCourse);
};
