import express from 'express';
import { getFeedbacks, createFeedback } from '../controllers/feedback.controller.js';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

router.get('/', getFeedbacks);
router.post('/', verifyToken, createFeedback);

export default router;
