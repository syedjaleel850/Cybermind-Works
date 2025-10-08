import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Job from './src/models/Job.js';

dotenv.config();

const sampleJobs = [
  {
    role: 'Frontend Developer',
    company: 'TechCorp',
    location: 'Bangalore, India',
    salary: '15-25 LPA',
    experience: '2-4 years',
    jobType: 'Full-time',
    postedAgo: '2 days ago',
    summary: [
      'Build user interfaces using React.js',
      'Collaborate with design and backend teams',
      'Write clean and maintainable code'
    ],
    logo: 'default.png'
  },
  {
    role: 'Backend Developer',
    company: 'DataSystems',
    location: 'Remote',
    salary: '20-30 LPA',
    experience: '3-5 years',
    jobType: 'Full-time',
    postedAgo: '1 week ago',
    summary: [
      'Develop and maintain server-side logic',
      'Design and implement APIs',
      'Optimize database queries'
    ],
    logo: 'default.png'
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Job.deleteMany({});
    console.log('🧹 Cleared existing jobs');

    // Insert sample data
    const createdJobs = await Job.insertMany(sampleJobs);
    console.log(`🌱 Seeded ${createdJobs.length} jobs`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
