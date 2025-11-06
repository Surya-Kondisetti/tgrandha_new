import express from 'express';
import { getAllCourses, getCourseById, createCourse, bulkCreateCourses } from '../controllers/course.controller.js';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

router.get('/', getAllCourses);
router.get('/:id', getCourseById);
router.post('/', verifyToken, createCourse);
router.post('/bulk', verifyToken, bulkCreateCourses);

export default router;
