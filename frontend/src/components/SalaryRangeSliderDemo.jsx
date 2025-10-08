/**
 * SalaryRangeSliderDemo - Demo page showcasing the SalaryRangeSlider component
 * 
 * Features:
 * - Example job data with salary ranges
 * - Real-time filtering based on slider selection
 * - Job count updates
 * - Responsive job cards grid
 */

import React, { useState, useMemo } from 'react';
import SalaryRangeSlider from './SalaryRangeSlider';
import { filterJobs, formatINR, toMonthlyFromLpa } from '../helpers/salary';

// Sample job data for demonstration
const sampleJobs = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'TechCorp',
    location: 'Bangalore',
    minLpa: 4.5,
    maxLpa: 7.0,
    type: 'Full-time',
    experience: '2-4 years'
  },
  {
    id: 2,
    title: 'Backend Developer',
    company: 'StartupXYZ',
    location: 'Mumbai',
    minLpa: 6.0,
    maxLpa: 10.0,
    type: 'Full-time',
    experience: '3-5 years'
  },
  {
    id: 3,
    title: 'Full Stack Developer',
    company: 'BigTech Inc',
    location: 'Hyderabad',
    minLpa: 8.0,
    maxLpa: 15.0,
    type: 'Full-time',
    experience: '4-7 years'
  },
  {
    id: 4,
    title: 'UI/UX Designer',
    company: 'DesignStudio',
    location: 'Pune',
    minLpa: 3.5,
    maxLpa: 6.5,
    type: 'Full-time',
    experience: '1-3 years'
  },
  {
    id: 5,
    title: 'DevOps Engineer',
    company: 'CloudSolutions',
    location: 'Chennai',
    minLpa: 7.0,
    maxLpa: 12.0,
    type: 'Full-time',
    experience: '3-6 years'
  },
  {
    id: 6,
    title: 'Data Scientist',
    company: 'AI Labs',
    location: 'Delhi',
    minLpa: 10.0,
    maxLpa: 18.0,
    type: 'Full-time',
    experience: '4-8 years'
  },
  {
    id: 7,
    title: 'Mobile Developer',
    company: 'AppFactory',
    location: 'Bangalore',
    minLpa: 5.0,
    maxLpa: 9.0,
    type: 'Full-time',
    experience: '2-5 years'
  },
  {
    id: 8,
    title: 'Product Manager',
    company: 'ProductCo',
    location: 'Mumbai',
    minLpa: 12.0,
    maxLpa: 25.0,
    type: 'Full-time',
    experience: '5-10 years'
  }
];

/**
 * JobCard component to display individual job information
 */
const JobCard = ({ job }) => {
  const monthlyMin = toMonthlyFromLpa(job.minLpa);
  const monthlyMax = toMonthlyFromLpa(job.maxLpa);
  
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg text-gray-900">{job.title}</h3>
        <span className="text-sm text-gray-500">{job.type}</span>
      </div>
      
      <div className="text-gray-600 mb-2">
        <p className="font-medium">{job.company}</p>
        <p className="text-sm">{job.location}</p>
        <p className="text-sm">{job.experience}</p>
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="text-sm text-gray-700">
          <p className="font-medium">
            {formatINR(monthlyMin)} - {formatINR(monthlyMax)} /month
          </p>
          <p className="text-xs text-gray-500">
            ({job.minLpa.toFixed(1)} - {job.maxLpa.toFixed(1)} LPA)
          </p>
        </div>
      </div>
    </div>
  );
};

/**
 * Main demo component
 */
const SalaryRangeSliderDemo = () => {
  const [salaryRange, setSalaryRange] = useState({ minLpa: 6, maxLpa: 12 });
  
  // Filter jobs based on current salary range
  const filteredJobs = useMemo(() => {
    return filterJobs(sampleJobs, salaryRange);
  }, [salaryRange]);
  
  // Handle range change from slider
  const handleRangeChange = (newRange) => {
    setSalaryRange(newRange);
  };
  
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Salary Range Slider Demo
        </h1>
        <p className="text-gray-600">
          Use the slider below to filter jobs by salary range. The slider shows both monthly salary and LPA values.
        </p>
      </div>
      
      {/* Salary Range Slider */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <SalaryRangeSlider
          minLpa={0}
          maxLpa={30}
          stepLpa={0.5}
          defaultValue={[6, 12]}
          onRangeChange={handleRangeChange}
          className="max-w-2xl"
        />
      </div>
      
      {/* Results Summary */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            Job Results
          </h2>
          <div className="text-sm text-gray-600">
            Showing {filteredJobs.length} of {sampleJobs.length} jobs
          </div>
        </div>
        
        <div className="mt-2 text-sm text-gray-600">
          Salary range: {formatINR(toMonthlyFromLpa(salaryRange.minLpa))} - {formatINR(toMonthlyFromLpa(salaryRange.maxLpa))} per month
          ({salaryRange.minLpa.toFixed(1)} - {salaryRange.maxLpa.toFixed(1)} LPA)
        </div>
      </div>
      
      {/* Jobs Grid */}
      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-2">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">No jobs found</h3>
          <p className="text-gray-500">
            Try adjusting your salary range to see more results.
          </p>
        </div>
      )}
      
      {/* Debug Info */}
      <div className="mt-12 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-medium text-gray-900 mb-2">Debug Information</h3>
        <div className="text-sm text-gray-600 space-y-1">
          <p>Current Range: {salaryRange.minLpa} - {salaryRange.maxLpa} LPA</p>
          <p>Monthly Range: {formatINR(toMonthlyFromLpa(salaryRange.minLpa))} - {formatINR(toMonthlyFromLpa(salaryRange.maxLpa))}</p>
          <p>Filtered Jobs: {filteredJobs.length}/{sampleJobs.length}</p>
        </div>
      </div>
    </div>
  );
};

export default SalaryRangeSliderDemo;
