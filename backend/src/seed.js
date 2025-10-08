import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Item from './models/Item.js';
import Job from './models/Job.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://syedjaleel850_db_user:K2KBdwfYA5uaQJ9K@cluster0.br6jmcw.mongodb.net/jobportal?retryWrites=true&w=majority&appName=Cluster0';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI, { dbName: 'mern_app' });
    const count = await Item.countDocuments();
    if (count === 0) {
      await Item.insertMany([
        { title: 'React Logo', description: 'React image from assets if available', image: 'react.svg' },
        { title: 'Sample Item', description: 'No image available, will show layout only', image: 'missing.png' }
      ]);
      console.log('Seeded initial items');
    } else {
      console.log('Items already exist, skipping seed');
    }

    const jobCount = await Job.countDocuments();
    if (jobCount === 0) {
      await Job.insertMany([
        {
          company: 'Amazon',
          role: 'Full Stack Developer',
          experience: '1-3 yr Exp',
          workMode: 'Onsite',
          salary: '12LPA',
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
          postedAgo: '24h Ago',
          summary: [
            'A user-friendly interface lets you browse stunning photos and videos',
            'Filter destinations based on interests and travel style, and create personalized'
          ],
          logo: 'swiggy_logo.png'
        }
      ]);
      console.log('Seeded jobs');
    } else {
      console.log('Jobs already exist, skipping seed');
    }
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
  }
}

seed();


