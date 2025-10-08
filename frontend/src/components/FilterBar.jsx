// FilterBar.jsx
import React, { useState, useCallback, useEffect } from "react";
import searchIcon from "../assets/search.png";
import locationIcon from "../assets/Location.png";
import vectorIcon from "../assets/Vector.png";
import SalaryRangeSlider from "./SalaryRangeSlider";

const FilterBar = ({ onFilterChange = () => {} }) => {
  const [filters, setFilters] = useState({
    query: "",
    location: "",
    type: "",
    salaryMin: 0, // Start with 0 to show all jobs initially
    salaryMax: 100, // Set a reasonable upper limit
  });
  const [isInitialRender, setIsInitialRender] = useState(true);

  // Convert monthly salary to LPA (Lakhs Per Annum)
  const monthlyToLPA = useCallback(
    (monthlyK) => ((monthlyK * 12) / 100).toFixed(1),
    []
  );

  // Handle filter changes
  const handleChange = useCallback((field, value) => {
    setFilters(prev => {
      const newFilters = { ...prev, [field]: value };
      return newFilters;
    });
    setIsInitialRender(false);
  }, []);

  // Only call onFilterChange when filters actually change, not on initial render
  useEffect(() => {
    if (isInitialRender) return;
    
    const converted = {
      ...filters,
      salaryMin: parseFloat(monthlyToLPA(filters.salaryMin)),
      salaryMax: parseFloat(monthlyToLPA(filters.salaryMax)),
    };
    
    console.log('FilterBar calling onFilterChange with:', converted);
    onFilterChange(converted);
  }, [filters, monthlyToLPA, onFilterChange, isInitialRender]);

  const handleSalaryRangeChange = useCallback(({ minMonthly, maxMonthly }) => {
    const minK = Math.round(minMonthly / 1000);
    const maxK = Math.round(maxMonthly / 1000);
    setFilters((prev) => ({ ...prev, salaryMin: minK, salaryMax: maxK }));
  }, []);

  return (
    <div className="relative w-full">
      {/* Outer container: centered and width‑bounded on larger screens */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Positioning for desktop hero placement, but safe on mobile */}
        <div className="w-full lg:absolute lg:left-1/2 lg:top-[140px] lg:-translate-x-1/2 lg:max-w-[1290px]">
          {/* Unified responsive grid */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
            {/* Search */}
            <div className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg border border-gray-200 shadow-sm md:rounded-none md:shadow-none md:border-0 md:bg-transparent md:py-0 md:h-[48px] md:border-r md:border-r-[#E5E5E5]">
              <img src={searchIcon} alt="" className="w-4 h-4 md:w-5 md:h-5" />
              <input
                type="text"
                placeholder="Search By Job Title, Role"
                value={filters.query}
                onChange={(e) => handleChange("query", e.target.value)}
                className="w-full bg-transparent outline-none text-sm md:text-[16px] placeholder:text-[#686868] text-gray-800 font-medium"
                aria-label="Search by job title or role"
              />
            </div>

            {/* Location */}
            <div className="relative flex items-center gap-3 px-4 py-3 bg-white rounded-lg border border-gray-200 shadow-sm md:rounded-none md:shadow-none md:border-0 md:bg-transparent md:py-0 md:h-[48px] md:border-r md:border-r-[#E5E5E5]">
              <img src={locationIcon} alt="" className="w-4 h-4 md:w-5 md:h-5" />
              <select
                value={filters.location}
                onChange={(e) => handleChange("location", e.target.value)}
                className="w-full bg-transparent outline-none text-sm md:text-[16px] text-[#686868] pr-8 appearance-none cursor-pointer font-medium"
                aria-label="Preferred location"
              >
                <option value="">Preferred Location</option>
                <option value="Chennai">Chennai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Pune">Pune</option>
              </select>
              {/* custom chevron */}
              <svg
                className="pointer-events-none absolute right-3 w-4 h-4 text-gray-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>

            {/* Job type */}
            <div className="relative flex items-center gap-3 px-4 py-3 bg-white rounded-lg border border-gray-200 shadow-sm md:rounded-none md:shadow-none md:border-0 md:bg-transparent md:py-0 md:h-[48px] md:border-r md:border-r-[#E5E5E5]">
              <img src={vectorIcon} alt="" className="w-4 h-4 md:w-5 md:h-5" />
              <select
                value={filters.type}
                onChange={(e) => handleChange("type", e.target.value)}
                className="w-full bg-transparent outline-none text-sm md:text-[16px] text-[#686868] pr-8 appearance-none cursor-pointer font-medium"
                aria-label="Job type"
              >
                <option value="">Job type</option>
                <option value="FullTime">FullTime</option>
                <option value="Internship">Internship</option>
                <option value="PartTime">Parttime</option>
                <option value="Contract">Contract</option>
              </select>
              <svg
                className="pointer-events-none absolute right-3 w-4 h-4 text-gray-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>

            {/* Salary range */}
            <div className="px-4 py-3 bg-white rounded-lg border border-gray-200 shadow-sm md:rounded-none md:shadow-none md:border-0 md:bg-transparent md:py-0 md:h-[48px]">
              <SalaryRangeSlider
                minLpa={0}
                maxLpa={25}
                stepLpa={0.5}
                defaultValue={[0.0, 35.0]}
                onRangeChange={handleSalaryRangeChange}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
