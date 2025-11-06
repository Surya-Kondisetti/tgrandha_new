import express from 'express';
import { getJobs, createJob } from '../controllers/job.controller.js';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

router.get('/', verifyToken, getJobs);
router.post('/', verifyToken, createJob);

export default router;
