import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import itemsRouter from './routes/items.js';
import jobsRouter from './routes/jobs.js';
import Job from './models/Job.js';

dotenv.config();

const app = express();
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://syedjaleel850_db_user:K2KBdwfYA5uaQJ9K@cluster0.br6jmcw.mongodb.net/jobportal?retryWrites=true&w=majority&appName=Cluster0';

// Configure CORS with specific origin
const corsOptions = {
  origin: [
    'https://cybermind-works-1.onrender.com',  // Removed trailing slash
    'https://cybermind-works-rm3w.onrender.com',
    'http://localhost:5173',
    'http://localhost:4000'
  ],
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  credentials: true,
  optionsSuccessStatus: 200
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(morgan('dev'));

const PORT = process.env.PORT || 4000;

// Test route to check MongoDB connection and data
app.get('/api/check-jobs', async (req, res) => {
  try {
    const count = await Job.countDocuments();
    const sample = await Job.findOne();
    res.set('Cache-Control', 'no-store');
    res.json({
      status: 'success',
      totalJobs: count,
      sampleJob: sample || 'No jobs found',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      message: 'Failed to fetch jobs',
      error: error.message 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    dbStatus: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    message: 'Job Management API is running',
    environment: process.env.NODE_ENV || 'development'
  });
});

// Routes
app.use('/api/items', itemsRouter);
app.use('/api/jobs', jobsRouter);

// Updated jobs route to prevent caching
app.get('/api/jobs', async (req, res) => {
  try {
    const jobs = await Job.find({}).sort({ createdAt: -1 });
    res.set('Cache-Control', 'no-store');
    res.json(jobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ error: 'Failed to fetch jobs', details: error.message });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

async function start() {
  try {
    // Connect to MongoDB with better options
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000, // 10 seconds
      socketTimeoutMS: 45000, // 45 seconds
      bufferCommands: false,
      maxPoolSize: 10,
      useNewUrlParser: true,
      useUnifiedTopology: true,
      dbName: 'jobportal' // Explicitly set the database name
    });
    
    console.log('✅ Connected to MongoDB Atlas');
    
    // Verify the database connection
    const db = mongoose.connection;
    db.on('error', console.error.bind(console, 'MongoDB connection error:'));
    db.once('open', () => {
      console.log('🗄️ Database connection established');
    });
    
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 API running on port ${PORT}`);
      console.log(`📊 Health check: /api/health`);
      console.log(`🔍 Check jobs data: /api/check-jobs`);
      console.log(`💼 Jobs endpoint: /api/jobs`);
      console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err.message);
    console.error('Full error:', err);
    
    // Don't exit immediately in production, try to start server without DB
    if (process.env.NODE_ENV !== 'production') {
      process.exit(1);
    } else {
      console.log('⚠️ Starting server without database connection...');
      app.listen(PORT, '0.0.0.0', () => {
        console.log(`🚀 API running on port ${PORT} (DB connection failed)`);
      });
    }
  }
}

start();


