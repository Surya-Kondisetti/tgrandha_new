// controllers/job.controller.js
import Job from '../models/job.model.js';

export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ title: 1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createJob = async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
