/**
 * SalaryRangeSlider - Production-ready dual-thumb range slider for salary filtering
 * 
 * Features:
 * - Two independent thumbs for min/max salary selection
 * - Displays both LPA and monthly ₹ values
 * - Accessible keyboard navigation and ARIA labels
 * - Indian number formatting with proper grouping
 * - Responsive design (320px+ width)
 * - Real-time filtering callback
 */

import React, { useState, useCallback, useMemo } from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import { 
  toMonthlyFromLpa, 
  toLpaFromMonthly, 
  formatINR, 
  filterJobs,
  clamp, 
  roundToStep 
} from '../helpers/salary';

/**
 * SalaryRangeSlider Component
 * 
 * @param {Object} props - Component props
 * @param {number} props.minLpa - Minimum LPA value (default: 0)
 * @param {number} props.maxLpa - Maximum LPA value (default: 50)
 * @param {number} props.stepLpa - Step size in LPA (default: 0.5)
 * @param {Array} props.defaultValue - Default range [min, max] in LPA
 * @param {Function} props.onRangeChange - Callback fired on range change
 * @param {string} props.className - Additional CSS classes
 */
const SalaryRangeSlider = ({
  minLpa = 0,
  maxLpa = 50,
  stepLpa = 0.5,
  defaultValue = [0, 12], // Default 6-12 LPA range
  onRangeChange,
  className = ''
}) => {
  // State for current range in LPA
  const [range, setRange] = useState(defaultValue);
  
  // Derive monthly values from LPA
  const monthlyRange = useMemo(() => [
    toMonthlyFromLpa(range[0]),
    toMonthlyFromLpa(range[1])
  ], [range]);

  // Handle range change with validation and callbacks
  const handleRangeChange = useCallback((newRange) => {
    // Clamp values to bounds
    const clampedMin = clamp(newRange[0], minLpa, maxLpa);
    const clampedMax = clamp(newRange[1], minLpa, maxLpa);
    
    // Ensure minimum 0.5 LPA between thumbs
    const minGap = 0.5;
    let finalMin = clampedMin;
    let finalMax = clampedMax;
    
    if (finalMax - finalMin < minGap) {
      if (newRange[0] !== range[0]) {
        // Min thumb moved, adjust max
        finalMax = Math.min(finalMin + minGap, maxLpa);
      } else {
        // Max thumb moved, adjust min
        finalMin = Math.max(finalMax - minGap, minLpa);
      }
    }
    
    // Round to step values
    finalMin = roundToStep(finalMin, stepLpa);
    finalMax = roundToStep(finalMax, stepLpa);
    
    const finalRange = [finalMin, finalMax];
    setRange(finalRange);
    
    // Fire callback with all values
    if (onRangeChange) {
      onRangeChange({
        minLpa: finalMin,
        maxLpa: finalMax,
        minMonthly: toMonthlyFromLpa(finalMin),
        maxMonthly: toMonthlyFromLpa(finalMax)
      });
    }
  }, [minLpa, maxLpa, stepLpa, range, onRangeChange]);

  // Slider styles matching the visual spec
  const sliderStyles = {
    rail: {
      backgroundColor: '#E5E7EB', // Light gray rail
      height: 4,
    },
    track: {
      backgroundColor: '#111111', // Solid black active range
      height: 4,
    },
    handle: {
      width: 16,
      height: 16,
      marginTop: -6, // Center on 4px track
      backgroundColor: '#FFFFFF',
      border: '1px solid #D1D5DB',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      opacity: 1,
    },
    handleActive: {
      width: 18,
      height: 18,
      marginTop: -7,
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    }
  };

  return (
    <div className={`salary-range-slider ${className}`} style={{ width: "80%", minWidth: 320 }}>
      {/* Header with current range display */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-[16px] font-bold text-[#222222]">Salary Per Month</span>
        <span className="text-[16px] font-bold text-[#222222]">
          {formatINR(monthlyRange[0])} – {formatINR(monthlyRange[1])}
        </span>
      </div>
      
      {/* LPA display */}
      {/* <div className="flex justify-end mb-4">
        <span className="text-[12px] text-[#666666]">
          (≈ {range[0].toFixed(1)}–{range[1].toFixed(1)} LPA)
        </span>
      </div> */}

      {/* Slider container */}
      <div className="px-2 ">
        <Slider
          range
          min={minLpa}
          max={maxLpa}
          step={stepLpa}
          value={range}
          onChange={handleRangeChange}
          allowCross={false}
          pushable={0.5} // Minimum 0.5 LPA gap between thumbs
          railStyle={sliderStyles.rail}
          trackStyle={[sliderStyles.track]}
          handleStyle={[sliderStyles.handle, sliderStyles.handle]}
          activeDotStyle={sliderStyles.handleActive}
          // Accessibility attributes
          ariaLabelForHandle={[
            `Minimum salary ${formatINR(monthlyRange[0])} per month`,
            `Maximum salary ${formatINR(monthlyRange[1])} per month`
          ]}
          // Keyboard navigation
          keyboard
          dots={false}
          included={true}
          className="salary-slider"
        />
      </div>

      {/* Range labels */}
      <div className="flex justify-between text-[12px] text-[#666666] mt-2">
        <span>{formatINR(toMonthlyFromLpa(minLpa))}</span>
        <span>{formatINR(toMonthlyFromLpa(maxLpa))}</span>
      </div>
    </div>
  );
};

// Named export
export { SalaryRangeSlider };

// Default export
export default SalaryRangeSlider;
