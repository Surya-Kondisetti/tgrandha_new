import express from 'express';
import { getMessages, postMessage } from '../controllers/message.controller.js';
import verifyToken from '../middleware/verifyToken.js';

const router = express.Router();

router.get('/', getMessages);
router.post('/', verifyToken, postMessage);

export default router;
