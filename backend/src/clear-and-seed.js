import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Item from './models/Item.js';
import Job from './models/Job.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_app';

async function clearAndSeed() {
  try {
    await mongoose.connect(MONGODB_URI, { dbName: 'mern_app' });
    
    // Clear existing data
    await Job.deleteMany({});
    console.log('Cleared existing jobs');
    
    // Insert fresh data with correct logos
    await Job.insertMany([
      {
        company: 'Amazon',
        role: 'Full Stack Developer',
        experience: '1-3 yr Exp',
        workMode: 'Onsite',
        salary: '12LPA',
        salaryMin: 12,
        salaryMax: 15,
        postedAgo: '24h Ago',
        summary: [
          'A user-friendly interface lets you browse stunning photos and videos',
          'Filter destinations based on interests and travel style, and create personalized'
        ],
        logo: 'amazon.png'
      },
      {
        company: 'Tesla',
        role: 'Node Js Developer',
        experience: '1-3 yr Exp',
        workMode: 'Onsite',
        salary: '12LPA',
        salaryMin: 12,
        salaryMax: 18,
        postedAgo: '24h Ago',
        summary: [
          'A user-friendly interface lets you browse stunning photos and videos',
          'Filter destinations based on interests and travel style, and create personalized'
        ],
        logo: 'tesla.png'
      },
      {
        company: 'Swiggy',
        role: 'UX/UI Designer',
        experience: '1-3 yr Exp',
        workMode: 'Onsite',
        salary: '12LPA',
        salaryMin: 10,
        salaryMax: 14,
        postedAgo: '24h Ago',
        summary: [
          'A user-friendly interface lets you browse stunning photos and videos',
          'Filter destinations based on interests and travel style, and create personalized'
        ],
        logo: 'swiggy_logo.png'
      },
      {
        company: 'Amazon',
        role: 'React Developer',
        experience: '2-4 yr Exp',
        workMode: 'Remote',
        salary: '15LPA',
        salaryMin: 15,
        salaryMax: 20,
        postedAgo: '1d Ago',
        summary: [
          'Work with cutting-edge React technologies',
          'Build scalable web applications'
        ],
        logo: 'amazon.png'
      },
      {
        company: 'Google',
        role: 'Frontend Developer',
        experience: '3-5 yr Exp',
        workMode: 'Hybrid',
        salary: '25LPA',
        salaryMin: 25,
        salaryMax: 30,
        postedAgo: '2h Ago',
        summary: [
          'Build next-generation web applications',
          'Work with modern JavaScript frameworks'
        ],
        logo: 'amazon.png'
      },
      {
        company: 'Microsoft',
        role: 'Backend Developer',
        experience: '2-4 yr Exp',
        workMode: 'Remote',
        salary: '20LPA',
        salaryMin: 18,
        salaryMax: 25,
        postedAgo: '5h Ago',
        summary: [
          'Develop scalable backend systems',
          'Work with cloud technologies'
        ],
        logo: 'amazon.png'
      }
    ]);
    console.log('Seeded jobs with correct logos');
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
  }
}

clearAndSeed();
