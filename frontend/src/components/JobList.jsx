// src/components/JobList.jsx
import React from 'react';
import JobCard from './JobCard';

const JobList = ({ jobs }) => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-[24px] justify-items-center px-4 sm:px-0">
        {jobs.length > 0 ? (
          jobs.map((job, index) => <JobCard key={job._id || job.id || index} job={job} />)
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">No job listings found.</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your filters to see more results.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobList;