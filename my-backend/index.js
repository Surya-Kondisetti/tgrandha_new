import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import courseRoutes from './routes/course.routes.js';
import jobRoutes from './routes/job.routes.js';
import feedbackRoutes from './routes/feedback.routes.js';
import messageRoutes from './routes/message.routes.js';
import faqRoutes from './routes/faq.routes.js';
import storyRoutes from './routes/story.routes.js';
import freeCourseRoutes from './routes/freecourse.routes.js';
import talenthubRoutes from './routes/talenthub.routes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/faqs', faqRoutes);
app.use('/api/successstories', storyRoutes);
app.use('/api/freecourses', freeCourseRoutes);
app.use('/api/talenthub', talenthubRoutes);
// Start Server
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
