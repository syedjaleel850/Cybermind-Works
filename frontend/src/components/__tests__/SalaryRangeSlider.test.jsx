/**
 * Tests for SalaryRangeSlider component
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SalaryRangeSlider from '../SalaryRangeSlider';

// Mock rc-slider to avoid complex DOM interactions in tests
jest.mock('rc-slider', () => {
  return function MockSlider({ onChange, value, ...props }) {
    return (
      <div data-testid="mock-slider">
        <input
          data-testid="min-slider"
          type="range"
          value={value[0]}
          onChange={(e) => onChange([parseFloat(e.target.value), value[1]])}
          {...props}
        />
        <input
          data-testid="max-slider"
          type="range"
          value={value[1]}
          onChange={(e) => onChange([value[0], parseFloat(e.target.value)])}
          {...props}
        />
      </div>
    );
  };
});

describe('SalaryRangeSlider', () => {
  const defaultProps = {
    minLpa: 0,
    maxLpa: 50,
    stepLpa: 0.5,
    defaultValue: [6, 12],
    onRangeChange: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders with default values', () => {
    render(<SalaryRangeSlider {...defaultProps} />);
    
    expect(screen.getByText('Salary Per Month')).toBeInTheDocument();
    expect(screen.getByText(/₹50,000 – ₹1,00,000/)).toBeInTheDocument();
    expect(screen.getByText(/(≈ 6.0–12.0 LPA)/)).toBeInTheDocument();
  });

  test('displays correct monthly salary formatting', () => {
    render(<SalaryRangeSlider {...defaultProps} defaultValue={[8, 15]} />);
    
    // 8 LPA = ₹66,667/month, 15 LPA = ₹1,25,000/month (rounded)
    expect(screen.getByText(/₹66,667 – ₹1,25,000/)).toBeInTheDocument();
    expect(screen.getByText(/(≈ 8.0–15.0 LPA)/)).toBeInTheDocument();
  });

  test('calls onRangeChange when slider values change', () => {
    const mockOnRangeChange = jest.fn();
    render(<SalaryRangeSlider {...defaultProps} onRangeChange={mockOnRangeChange} />);
    
    const minSlider = screen.getByTestId('min-slider');
    fireEvent.change(minSlider, { target: { value: '8' } });
    
    expect(mockOnRangeChange).toHaveBeenCalledWith(
      expect.objectContaining({
        minLpa: 8,
        maxLpa: 12,
        minMonthly: expect.any(Number),
        maxMonthly: expect.any(Number)
      })
    );
  });

  test('displays range labels correctly', () => {
    render(<SalaryRangeSlider {...defaultProps} minLpa={5} maxLpa={25} />);
    
    // Should show formatted monthly values for min and max LPA
    expect(screen.getByText('₹41,667')).toBeInTheDocument(); // 5 LPA monthly
    expect(screen.getByText('₹2,08,333')).toBeInTheDocument(); // 25 LPA monthly
  });

  test('applies custom className', () => {
    const { container } = render(
      <SalaryRangeSlider {...defaultProps} className="custom-class" />
    );
    
    expect(container.firstChild).toHaveClass('salary-range-slider', 'custom-class');
  });

  test('handles edge case values', () => {
    render(<SalaryRangeSlider {...defaultProps} defaultValue={[0, 0.5]} />);
    
    expect(screen.getByText(/₹0 – ₹4,167/)).toBeInTheDocument();
    expect(screen.getByText(/(≈ 0.0–0.5 LPA)/)).toBeInTheDocument();
  });

  test('maintains minimum width for responsiveness', () => {
    const { container } = render(<SalaryRangeSlider {...defaultProps} />);
    
    const sliderContainer = container.firstChild;
    expect(sliderContainer).toHaveStyle('min-width: 320px');
  });
});

describe('SalaryRangeSlider Integration', () => {
  test('slider and display values stay in sync', () => {
    const mockOnRangeChange = jest.fn();
    render(<SalaryRangeSlider 
      minLpa={0}
      maxLpa={30}
      stepLpa={0.5}
      defaultValue={[10, 20]}
      onRangeChange={mockOnRangeChange}
    />);
    
    // Initial display should match default values
    expect(screen.getByText(/₹83,333 – ₹1,66,667/)).toBeInTheDocument();
    expect(screen.getByText(/(≈ 10.0–20.0 LPA)/)).toBeInTheDocument();
    
    // Change max value
    const maxSlider = screen.getByTestId('max-slider');
    fireEvent.change(maxSlider, { target: { value: '25' } });
    
    expect(mockOnRangeChange).toHaveBeenCalledWith(
      expect.objectContaining({
        minLpa: 10,
        maxLpa: 25,
        minMonthly: 83333,
        maxMonthly: 208333
      })
    );
  });
});
