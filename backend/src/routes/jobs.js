import { Router } from 'express';
import Job from '../models/Job.js';

const router = Router();

// GET /api/jobs - Get all jobs with optional filtering
router.get('/', async (req, res) => {
  try {
    const { query, location, type, salaryMin = 10, salaryMax = 10000000 } = req.query;
    
    // Build MongoDB query
    let mongoQuery = {};
    
    if (query) {
      mongoQuery.$or = [
        { role: { $regex: query, $options: 'i' } },
        { company: { $regex: query, $options: 'i' } }
      ];
    }
    
    if (location) {
      mongoQuery.location = { $regex: location, $options: 'i' };
    }
    
    if (type) {
      mongoQuery.jobType = type;
    }
    
    // Only apply salary filters if they are explicitly provided and different from defaults
    if (req.query.salaryMin || req.query.salaryMax) {
      mongoQuery.$and = mongoQuery.$and || [];
      if (req.query.salaryMin && parseInt(req.query.salaryMin) > 10) {
        mongoQuery.$and.push({ salaryMin: { $gte: parseInt(req.query.salaryMin) } });
      }
      if (req.query.salaryMax && parseInt(req.query.salaryMax) < 10000000) {
        mongoQuery.$and.push({ salaryMax: { $lte: parseInt(req.query.salaryMax) } });
      }
    }

    const jobs = await Job.find(mongoQuery).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    console.error('Error fetching jobs:', err);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// POST /api/jobs - Create a new job
router.post('/', async (req, res) => {
  try {
    const jobData = {
      ...req.body,
      postedAgo: 'Just now',
      workMode: req.body.workMode || 'Onsite',
      experience: req.body.experience || '1-3 yr Exp',
      summary: req.body.summary || [
        'Exciting opportunity to work with cutting-edge technology',
        'Join our dynamic team and make a real impact'
      ],
      logo: req.body.logo || 'default.png'
    };
    
    const newJob = new Job(jobData);
    await newJob.save();
    res.status(201).json(newJob);
  } catch (err) {
    console.error('Error creating job:', err);
    res.status(400).json({ error: 'Failed to create job', details: err.message });
  }
});

// GET /api/jobs/:id - Get a specific job by ID
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.json(job);
  } catch (err) {
    console.error('Error fetching job:', err);
    res.status(500).json({ error: 'Failed to fetch job' });
  }
});

// PUT /api/jobs/:id - Update a job
router.put('/:id', async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.json(job);
  } catch (err) {
    console.error('Error updating job:', err);
    res.status(400).json({ error: 'Failed to update job' });
  }
});

// DELETE /api/jobs/:id - Delete a job
router.delete('/:id', async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.json(job);
  } catch (err) {
    console.error('Error deleting job:', err);
    res.status(500).json({ error: 'Failed to delete job' });
  }
});

export default router;


