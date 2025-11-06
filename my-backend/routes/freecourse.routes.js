import express from 'express';
import { getFreeCourses, createFreeCourse } from '../controllers/freeCourse.controller.js';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

router.get('/', getFreeCourses); // Public
router.post('/', verifyToken, createFreeCourse);

export default router;
