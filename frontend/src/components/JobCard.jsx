// src/components/JobCard.jsx
import React from 'react';
import onsite from '../assets/onsite.png';
import salary from '../assets/Salary.png';

import work from '../assets/work.png';
import { Briefcase, MapPin, IndianRupee, CheckCircle } from 'lucide-react';

// A helper to dynamically get image paths from the assets folder
const getLogo = (logoName, companyName) => {
  // If no logoName provided, try to determine from company name
  if (!logoName || logoName === 'default.png') {
    const company = companyName?.toLowerCase();
    if (company?.includes('tesla')) {
      logoName = 'tesla.png';
    } else if (company?.includes('swiggy')) {
      logoName = 'swiggy_logo.png';
    } else if (company?.includes('amazon')) {
      logoName = 'amazon.png';
    } else {
      logoName = 'amazon.png'; // default fallback
    }
  }
  
  // Handle different logo name formats
  let actualLogoName = logoName;
  if (logoName === 'swiggy.png') actualLogoName = 'swiggy_logo.png';
  
  try {
    return new URL(`../assets/${actualLogoName}`, import.meta.url).href;
  } catch (error) {
    // Fallback to amazon logo if the specified logo doesn't exist
    console.warn(`Logo not found: ${actualLogoName}, using fallback`);
    return new URL(`../assets/amazon.png`, import.meta.url).href;
  }
};

const JobCard = ({ job }) => {
  // Handle both MongoDB ObjectId and regular id formats
  const jobId = job._id || job.id;
  
  return (
    <div className="bg-white h-[360px] overflow-clip relative rounded-[12px] shadow-[0px_0px_14px_0px_rgba(211,211,211,0.15)] w-full max-w-[316px] mx-auto sm:w-[316px]">
      {/* Company Logo */}
      <div className="absolute bg-gradient-to-b border border-solid border-white from-[#fefefd] h-[82px] left-[calc(25%-21.268px)] rounded-[13.179px] to-[#f1f1f1] top-[calc(50%-123px)] translate-x-[-50%] translate-y-[-50%] w-[83.464px]">
        <div className="h-[82px] overflow-clip relative rounded-[inherit] w-[83.464px]">
          <div className="absolute left-[8.79px] size-[65.893px] top-[8.05px]">
            <img 
              alt={`${job.company} logo`} 
              className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full rounded-full" 
              src={getLogo(job.logo, job.company)} 
            />
          </div>
        </div>
      </div>

      {/* Job Title */}
      <p className="absolute font-['Satoshi_Variable:Bold',_sans-serif] leading-[normal] not-italic text-[18px] sm:text-[20px] text-black text-left top-[117px] left-[16px] px-2 line-clamp-2">
      {job.role}
      </p>

      {/* Job Details Row */}
      {/* Top meta row (Experience • Onsite • Salary) */}
<div
  className="
    absolute left-[16px] top-[160px]
    flex items-center gap-[8px] sm:gap-[16px] flex-nowrap
    overflow-x-auto w-[284px] scrollbar-none
    lg:w-[263px] lg:h-[22px] lg:overflow-visible
  "
>
  <div className="flex items-center gap-[4px] shrink-0">
    <img src={work} alt="" className="w-3 h-3 sm:w-4 sm:h-4" />
    <p className="font-['Satoshi_Variable:Medium',_sans-serif] text-[#5a5a5a] text-[14px] sm:text-[16px] leading-normal">
      {job.experience}
    </p>
  </div>

  <div className="flex items-center gap-[4px] shrink-0">
    <img src={onsite} alt="" className="w-3 h-3 sm:w-4 sm:h-4" />
    <p className="font-['Satoshi_Variable:Medium',_sans-serif] text-[#5a5a5a] text-[14px] sm:text-[16px] leading-normal">
      {job.workMode}
    </p>
  </div>

  <div className="flex items-center gap-[4px] shrink-0">
    <img src={salary} alt="" className="w-3 h-3 sm:w-4 sm:h-4" />
    <p className="font-['Satoshi_Variable:Medium',_sans-serif] text-[#5a5a5a] text-[14px] sm:text-[16px] leading-normal">
      {job.salary}
    </p>
  </div>
</div>




      {/* Posted Time Badge */}
      <div className="absolute bg-[#b0d9ff] box-border content-stretch flex gap-[10px] items-center justify-center left-[calc(50%+64px)] px-[10px] py-[7px] rounded-[10px] top-[16px]">
        <p className="font-['Satoshi_Variable:Medium',_sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] sm:text-[14px] text-black text-center">
          {job.postedAgo}
        </p>
      </div>

      {/* Apply Now Button */}
      <div className="absolute bg-[#00aaff] border border-[#00aaff] border-solid box-border content-stretch flex gap-[10px] items-center justify-center left-1/2 px-[10px] py-[12px] rounded-[10px] top-[298px] translate-x-[-50%] w-[284px]">
        <p className="font-['Satoshi_Variable:Bold',_sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] sm:text-[16px] text-center text-white">
          Apply Now
        </p>
      </div>
      {/* Job Summary (scrollable) */}
      <ul
        className="
          absolute left-[9px] top-[202px]
          w-[300px] lg:w-[300px]
          h-[64px] lg:h-[76px]
          overflow-y-auto pr-2
          list-disc pl-6
          font-['Satoshi_Variable:Medium',_sans-serif] not-italic
          text-[#555555] text-[12px] sm:text-[14px] leading-[1.2]
          scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100
        "
      >
        {job.summary.map((point, index) => (
          <li key={index} className="mb-1">
            <span className="leading-normal whitespace-normal">{point}</span>
          </li>
        ))}
      </ul>
      
    </div>
  );
};

export default JobCard;