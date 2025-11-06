import express from 'express';
import { getFaqs, createFaq } from '../controllers/faq.controller.js';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

router.get('/', getFaqs); // Public
router.post('/', verifyToken, createFaq);

export default router;
