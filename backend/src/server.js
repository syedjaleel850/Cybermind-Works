import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import itemsRouter from './routes/items.js';
import jobsRouter from './routes/jobs.js';

dotenv.config();

const app = express();
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_app';

// Configure CORS with specific origin
const corsOptions = {
  origin: [
    'https://cybermind-works-1.onrender.com', // Frontend URL
    'http://localhost:5173' // For local development
  ],
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
  optionsSuccessStatus: 204
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(morgan('dev'));

const PORT = process.env.PORT || 4000;

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Job Management API is running with static data',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/items', itemsRouter);
app.use('/api/jobs', jobsRouter);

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
    });
    console.log('✅ Connected to MongoDB Atlas');
    
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 API running on port ${PORT}`);
      console.log(`📊 Health check: /api/health`);
      console.log(`💼 Jobs endpoint: /api/jobs`);
      console.log(`🗄️ Database connected successfully`);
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


