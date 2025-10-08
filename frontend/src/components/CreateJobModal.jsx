// src/components/CreateJobModal.jsx
import React, { useState, useCallback } from 'react';
import { X, Calendar, ChevronDown } from 'lucide-react';

const CreateJobModal = ({ isOpen, onClose, onJobCreated }) => {
  const [formData, setFormData] = useState({
    role: '',
    company: '',
    location: 'Chennai',
    jobType: 'FullTime',
    salaryMin: '', // Annual salary (e.g., 500000 for 5 LPA)
    salaryMax: '', // Annual salary (e.g., 1200000 for 12 LPA)
    deadline: '',
    description: '',
  });

  // Helper functions for salary conversion
  const annualToLPA = (annual) => (annual / 100000).toFixed(1); // Convert annual salary to LPA
  const formatSalaryDisplay = (min, max) => {
    if (!min || !max) return '';
    const minLPA = annualToLPA(min);
    const maxLPA = annualToLPA(max);
    return `${minLPA} - ${maxLPA} LPA`;
  };

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      // Convert annual salary to LPA for database storage
      const annualMin = parseInt(formData.salaryMin) || 0;
      const annualMax = parseInt(formData.salaryMax) || 0;
      const lpaMin = parseFloat(annualToLPA(annualMin));
      const lpaMax = parseFloat(annualToLPA(annualMax));
      
      // Format data for MongoDB API
      const jobData = {
        company: formData.company,
        role: formData.role,
        location: formData.location,
        jobType: formData.jobType,
        salaryMin: lpaMin, // Store as LPA
        salaryMax: lpaMax, // Store as LPA
        salary: `${lpaMin.toFixed(1)}-${lpaMax.toFixed(1)} LPA`,
        deadline: formData.deadline ? new Date(formData.deadline) : null,
        description: formData.description,
        summary: formData.description ? 
          formData.description.split('\n').filter(line => line.trim()).slice(0, 2) : [
            'Exciting opportunity to work with cutting-edge technology',
            'Join our dynamic team and make a real impact'
          ],
        experience: '1-3 yr Exp',
        workMode: 'Onsite',
        logo: 'default.png'
      };
      
      onJobCreated(jobData);
      
      // Reset form
      setFormData({
        role: '',
        company: '',
        location: 'Chennai',
        jobType: 'FullTime',
        salaryMin: '',
        salaryMax: '',
        deadline: '',
        description: '',
      });
    } catch (error) {
      console.error('Failed to create job:', error);
    }
  };

  // Helper for styled input fields
  const InputField = ({ label, name, value, onChange, placeholder, type = "text" }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-600 mb-1">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
      />
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-[16px] shadow-xl w-full max-w-[800px] relative mx-4 overflow-hidden">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors">
          <X size={24} />
        </button>

        <h2 className="font-bold text-[24px] text-center text-black pt-[32px] mb-[32px]">Create Job Opening</h2>
        
        <form onSubmit={handleSubmit} className="px-[32px] pb-[32px]">
          <div className="grid grid-cols-2 gap-[20px] mb-[24px]">
            <div className="flex flex-col gap-[8px]">
              <label className="font-medium text-[14px] text-gray-700">Job Title</label>
              <div className="border border-gray-300 h-[48px] rounded-[8px] relative">
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="Full Stack Developer"
                  className="w-full h-full px-[12px] bg-transparent outline-none text-[14px] text-black placeholder:text-gray-400 rounded-[8px] focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex flex-col gap-[8px]">
              <label className="font-medium text-[14px] text-gray-700">Company Name</label>
              <div className="border border-gray-300 h-[48px] rounded-[8px] relative">
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Amazon, Microsoft, Swiggy"
                  className="w-full h-full px-[12px] bg-transparent outline-none text-[14px] text-black placeholder:text-gray-400 rounded-[8px] focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[20px] mb-[24px]">
            <div className="flex flex-col gap-[8px]">
              <label className="font-medium text-[14px] text-gray-700">Location</label>
              <div className="border border-gray-300 h-[48px] rounded-[8px] relative">
                <select 
                  name="location" 
                  value={formData.location} 
                  onChange={handleChange} 
                  className="w-full h-full px-[12px] bg-white outline-none text-[14px] text-gray-600 appearance-none rounded-[8px] focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                >
                  <option value="">Choose Preferred Location</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Pune">Pune</option>
                </select>
                <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none">
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-[8px]">
              <label className="font-medium text-[14px] text-gray-700">Job Type</label>
              <div className="border border-gray-300 h-[48px] rounded-[8px] relative">
                <select 
                  name="jobType" 
                  value={formData.jobType} 
                  onChange={handleChange} 
                  className="w-full h-full px-[12px] bg-white outline-none text-[14px] text-black appearance-none rounded-[8px] focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                >
                  <option value="FullTime">FullTime</option>
                  <option value="Internship">Internship</option>
                  <option value="PartTime">Parttime</option>
                  <option value="Contract">Contract</option>
                </select>
                <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none">
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-[20px] mb-[24px]">
            <div className="flex flex-col gap-[8px]">
              <label className="font-medium text-[14px] text-gray-700">Annual Salary Range</label>
              <div className="flex gap-[12px]">
                <div className="border border-gray-300 h-[48px] rounded-[8px] flex-1 relative">
                  <span className="absolute left-[12px] top-1/2 -translate-y-1/2 text-gray-400 text-[14px]">₹</span>
                  <input 
                    type="number" 
                    name="salaryMin" 
                    value={formData.salaryMin} 
                    onChange={handleChange} 
                    placeholder="500000"
                    min="0"
                    max="1200000"
                    className="w-full h-full pl-[28px] pr-[12px] bg-transparent outline-none text-[14px] text-black placeholder:text-gray-400 rounded-[8px] focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="border border-gray-300 h-[48px] rounded-[8px] flex-1 relative">
                  <span className="absolute left-[12px] top-1/2 -translate-y-1/2 text-gray-400 text-[14px]">₹</span>
                  <input 
                    type="number" 
                    name="salaryMax" 
                    value={formData.salaryMax} 
                    onChange={handleChange} 
                    placeholder="1200000"
                    min="0"
                    max="1200000"
                    className="w-full h-full pl-[28px] pr-[12px] bg-transparent outline-none text-[14px] text-black placeholder:text-gray-400 rounded-[8px] focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
              {formData.salaryMin && formData.salaryMax && (
                <div className="text-[12px] text-gray-500 mt-1">
                  {annualToLPA(parseInt(formData.salaryMin))} - {annualToLPA(parseInt(formData.salaryMax))} LPA
                </div>
              )}
            </div>
            <div className="flex flex-col gap-[8px]">
              <label className="font-medium text-[14px] text-gray-700">Application Deadline</label>
              <div className="border border-gray-300 h-[48px] rounded-[8px] relative">
                <input 
                  type="date" 
                  name="deadline" 
                  value={formData.deadline} 
                  onChange={handleChange} 
                  className="w-full h-full px-[12px] bg-transparent outline-none text-[14px] text-black rounded-[8px] focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <Calendar className="absolute right-[12px] top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>
          </div>

          <div className="mb-[32px]">
            <label className="font-medium text-[14px] text-gray-700 mb-[8px] block">Job Description</label>
            <div className="border border-gray-300 h-[120px] rounded-[8px] relative">
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Please share a description to let the candidate know more about the job role"
                className="w-full h-full p-[12px] bg-transparent outline-none text-[14px] text-black placeholder:text-gray-400 rounded-[8px] resize-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              ></textarea>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <button 
              type="button" 
              className="bg-white border border-gray-300 flex gap-[10px] items-center justify-center px-[40px] py-[12px] rounded-[8px] hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-[16px] text-gray-700">Save Draft</span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>
            <button 
              type="submit" 
              className="bg-[#00aaff] flex gap-[10px] items-center justify-center px-[40px] py-[12px] rounded-[8px] hover:bg-[#0099ee] transition-colors"
            >
              <span className="font-medium text-[16px] text-white">Publish</span>
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path d="M12 8H4M12 8L8 4M12 8L8 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateJobModal;