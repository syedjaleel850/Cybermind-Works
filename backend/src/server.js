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

app.use(cors());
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
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, { dbName: 'mern_app' });
    console.log('✅ Connected to MongoDB');
    
    app.listen(PORT, () => {
      console.log(`🚀 API running on http://localhost:${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
      console.log(`💼 Jobs endpoint: http://localhost:${PORT}/api/jobs`);
      console.log(`🗄️ Database: ${MONGODB_URI}`);
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
}

start();


