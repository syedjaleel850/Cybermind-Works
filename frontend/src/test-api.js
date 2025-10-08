// Quick test script for API
import ApiService from './services/api.js';

async function testAPI() {
  try {
    console.log('Testing API connection...');
    
    // Test health check
    const health = await ApiService.healthCheck();
    console.log('Health check:', health);
    
    // Test get all jobs
    const jobs = await ApiService.getAllJobs();
    console.log('Jobs count:', jobs.length);
    console.log('First job:', jobs[0]);
    
    // Test with filters
    const filteredJobs = await ApiService.getAllJobs({ salaryMin: 10, salaryMax: 80 });
    console.log('Filtered jobs count:', filteredJobs.length);
    
  } catch (error) {
    console.error('API test failed:', error);
  }
}

testAPI();
