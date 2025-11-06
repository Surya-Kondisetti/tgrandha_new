// routes/talenthub.routes.js
import express from 'express';
import { getFeedbacks, createFeedback } from '../controllers/feedback.controller.js';
import { getJobs, createJob } from '../controllers/job.controller.js';
import { getMessages, postMessage } from '../controllers/message.controller.js';

const router = express.Router();

// Feedback
router.get('/feedbacks', getFeedbacks);
router.post('/feedbacks', createFeedback);

// Jobs
router.get('/jobs', getJobs);
router.post('/jobs', createJob);

// Messages
router.get('/messages', getMessages);
router.post('/messages', postMessage);

export default router;
