import express from 'express';
import { getStories, createStory } from '../controllers/story.controller.js';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

router.get('/', getStories); // Public
router.post('/', verifyToken, createStory);

export default router;
