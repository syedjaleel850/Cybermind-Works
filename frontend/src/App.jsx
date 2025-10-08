import React, { useState, useEffect, useCallback } from 'react';
import NavBar from './components/NavBar';
import FilterBar from './components/FilterBar';
import JobList from './components/JobList';
import CreateJobModal from './components/CreateJobModal';
import ApiService from './services/api';

function App() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Set initial filter values to show all jobs
  const [filters, setFilters] = useState({
    query: '',
    location: '',
    type: '',
    salaryMin: 0, // Start with 0 to include all jobs
    salaryMax: 100, // Set a reasonable upper limit
  });
  
  // Only apply filters when user interacts with them
  const [filtersActive, setFiltersActive] = useState(false);

  // Define loadJobs function first
  const loadJobs = useCallback(async (filterParams = {}) => {
    try {
      setLoading(true);
      setError(null);
      console.log('Loading jobs with filters:', filterParams);
      
      const jobsData = await ApiService.getAllJobs(filterParams);
      console.log('Jobs loaded successfully:', jobsData);
      
      if (!Array.isArray(jobsData)) {
        console.error('Expected jobsData to be an array but got:', jobsData);
        throw new Error('Invalid jobs data format received from server');
      }
      
      console.log(`Setting ${jobsData.length} jobs`);
      
      // Make sure we have valid job data
      const validJobs = jobsData.filter(job => job && (job._id || job.id));
      console.log(`Found ${validJobs.length} valid jobs out of ${jobsData.length}`);
      
      setJobs(validJobs);
      setFilteredJobs(validJobs);
    } catch (err) {
      console.error('Failed to load jobs:', err);
      setError(`Failed to load jobs: ${err.message}`);
      // Set empty arrays to ensure UI shows no jobs instead of showing stale data
      setJobs([]);
      setFilteredJobs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load jobs from API
  useEffect(() => {
    loadJobs({}); // Pass empty filters to get all jobs
  }, [loadJobs]);

  // Apply filters
  useEffect(() => {
    console.log('Applying filters:', filters);
    console.log('Total jobs before filtering:', jobs.length);
    
    // If no filters are active, show all jobs
    if (!filtersActive) {
      console.log('No active filters, showing all jobs');
      setFilteredJobs([...jobs]);
      return;
    }
    
    // If all filters are at their default values, show all jobs
    const allFiltersDefault = 
      filters.query === '' && 
      filters.location === '' && 
      filters.type === '' && 
      filters.salaryMin === 0 && 
      filters.salaryMax === 100;
      
    if (allFiltersDefault) {
      console.log('All filters at default, showing all jobs');
      setFilteredJobs([...jobs]);
      return;
    }

    console.log('Applying filters:', filters);
    console.log('Total jobs before filtering:', jobs.length);
    
    const filtered = jobs.filter(job => {
      // Filter by query (job title/role/company)
      if (filters.query && 
          !job.role?.toLowerCase().includes(filters.query.toLowerCase()) &&
          !job.company?.toLowerCase().includes(filters.query.toLowerCase())) {
        return false;
      }
      
      // Filter by location
      if (filters.location && 
          !job.location?.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }
      
      // Filter by job type
      if (filters.type && job.jobType?.toLowerCase() !== filters.type.toLowerCase()) {
        return false;
      }
      
      // Filter by salary range (LPA overlap)
      if (filters.salaryMin !== undefined && filters.salaryMax !== undefined) {
        // Convert salary strings to numbers for comparison
        const jobSalaryMin = parseFloat(job.salary?.split('-')[0]) || 0;
        const jobSalaryMax = parseFloat(job.salary?.split('-')[1]) || 0;
        
        // Check for overlap in salary ranges
        const hasOverlap = jobSalaryMax >= filters.salaryMin && jobSalaryMin <= filters.salaryMax;
        if (!hasOverlap) return false;
      }
      
      return true;
    });
    
    console.log(`Filtered ${filtered.length} jobs out of ${jobs.length} total jobs`);
    setFilteredJobs(filtered);
  }, [filters, jobs, filtersActive]);
  
  // Debugging effect
  useEffect(() => {
    console.log('Current jobs state:', jobs);
    console.log('Current filtered jobs:', filteredJobs);
  }, [jobs, filteredJobs]);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
    // Always set filtersActive to true when any filter changes
    // to ensure the filtering logic runs
    setFiltersActive(true);
  }, []);
  
  const handleJobCreated = async (newJobData) => {
    try {
      console.log('Creating job with data:', newJobData);
      
      const newJob = await ApiService.createJob(newJobData);
      console.log('Job created successfully:', newJob);
      
      setJobs(prevJobs => [newJob, ...prevJobs]);
      setFilteredJobs(prevJobs => [newJob, ...prevJobs]);
      setIsModalOpen(false);
      
      // Show success message
      alert('Job created successfully!');
    } catch (err) {
      console.error('Failed to create job:', err);
      alert(`Failed to create job: ${err.message}`);
    }
  };

  return (
    <div className="bg-[#fbfbff] relative min-h-screen">
      {/* Header Container - NavBar + FilterBar */}
      <div className="absolute bg-white left-1/2 overflow-visible shadow-[0px_0px_14px_0px_rgba(198,191,191,0.25)] top-0 translate-x-[-50%] w-full  h-auto lg:h-[214px]">
        <NavBar onOpenCreateJobModal={() => setIsModalOpen(true)} />
        <FilterBar onFilterChange={handleFilterChange} />
      </div>
      
      {/* Main content */}
      <main className="pt-[450px] sm:pt-[320px] lg:pt-[240px] px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-lg text-gray-600">Loading jobs...</div>
          </div>
        ) : error ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-lg text-red-600">{error}</div>
          </div>
        ) : (
          <JobList jobs={filteredJobs} />
        )}
      </main>
      
      <CreateJobModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onJobCreated={handleJobCreated}
      />
    </div>
  );
}



export default App;