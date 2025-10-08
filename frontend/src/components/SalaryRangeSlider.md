# SalaryRangeSlider Component

A production-ready React component that provides a dual-thumb range slider for filtering jobs by salary with Indian formatting and LPA conversion.

## Features

- ✅ **Dual-thumb range slider** with independent min/max controls
- ✅ **Indian number formatting** with proper grouping (₹1,00,000)
- ✅ **LPA ↔ Monthly conversion** with real-time display
- ✅ **Accessible** with ARIA labels and keyboard navigation
- ✅ **Responsive design** (320px+ width)
- ✅ **No thumb crossing** with minimum gap enforcement
- ✅ **Real-time filtering** callback with comprehensive data
- ✅ **Production-ready** with TypeScript support and unit tests

## Installation

```bash
npm install rc-slider
```

## Basic Usage

```jsx
import SalaryRangeSlider from './components/SalaryRangeSlider';

function App() {
  const handleRangeChange = ({ minLpa, maxLpa, minMonthly, maxMonthly }) => {
    console.log(`Range: ${minLpa}-${maxLpa} LPA (₹${minMonthly}-₹${maxMonthly}/month)`);
  };

  return (
    <SalaryRangeSlider
      minLpa={0}
      maxLpa={50}
      stepLpa={0.5}
      defaultValue={[6, 12]}
      onRangeChange={handleRangeChange}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `minLpa` | `number` | `0` | Minimum LPA value |
| `maxLpa` | `number` | `50` | Maximum LPA value |
| `stepLpa` | `number` | `0.5` | Step size in LPA |
| `defaultValue` | `[number, number]` | `[6, 12]` | Default range [min, max] in LPA |
| `onRangeChange` | `function` | `undefined` | Callback fired on range change |
| `className` | `string` | `''` | Additional CSS classes |

## Callback Data

The `onRangeChange` callback receives an object with:

```javascript
{
  minLpa: 6.0,        // Minimum LPA
  maxLpa: 12.0,       // Maximum LPA
  minMonthly: 50000,  // Minimum monthly salary in ₹
  maxMonthly: 100000  // Maximum monthly salary in ₹
}
```

## Helper Functions

### Salary Conversion

```javascript
import { toMonthlyFromLpa, toLpaFromMonthly, formatINR } from '../helpers/salary';

// Convert LPA to monthly
const monthly = toMonthlyFromLpa(12); // 100000 (₹1,00,000)

// Convert monthly to LPA
const lpa = toLpaFromMonthly(100000); // 12

// Format as Indian Rupees
const formatted = formatINR(100000); // "₹1,00,000"
```

### Job Filtering

```javascript
import { filterJobs } from '../helpers/salary';

const jobs = [
  { id: 1, minLpa: 4, maxLpa: 8 },
  { id: 2, minLpa: 10, maxLpa: 15 }
];

const filtered = filterJobs(jobs, { minLpa: 6, maxLpa: 12 });
// Returns jobs whose salary range overlaps with 6-12 LPA
```

## Conversion Rules

- **1 LPA = ₹1,00,000 per year**
- **Monthly salary = Annual ÷ 12**
- **Indian number formatting** with proper grouping

## Examples

### Basic Salary Range

```jsx
<SalaryRangeSlider
  minLpa={0}
  maxLpa={30}
  stepLpa={0.5}
  defaultValue={[5, 15]}
  onRangeChange={({ minLpa, maxLpa }) => {
    console.log(`Selected: ${minLpa}-${maxLpa} LPA`);
  }}
/>
```

### With Job Filtering

```jsx
function JobFilter() {
  const [jobs, setJobs] = useState(allJobs);
  
  const handleSalaryFilter = ({ minLpa, maxLpa }) => {
    const filtered = filterJobs(allJobs, { minLpa, maxLpa });
    setJobs(filtered);
  };

  return (
    <div>
      <SalaryRangeSlider
        minLpa={0}
        maxLpa={50}
        onRangeChange={handleSalaryFilter}
      />
      <JobList jobs={jobs} />
    </div>
  );
}
```

### Custom Styling

```jsx
<SalaryRangeSlider
  className="my-custom-slider"
  minLpa={0}
  maxLpa={25}
  defaultValue={[8, 18]}
/>
```

## Accessibility

- **ARIA labels** for screen readers
- **Keyboard navigation** with arrow keys, Page Up/Down
- **Focus indicators** with visible focus rings
- **Semantic markup** with proper roles

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Testing

Run the unit tests:

```bash
npm test -- SalaryRangeSlider
```

Tests cover:
- Salary conversion accuracy
- Indian number formatting
- Range validation and clamping
- Job filtering logic
- Component rendering and interactions

## Performance

- **Memoized calculations** for monthly conversions
- **Optimized re-renders** with useCallback
- **Lightweight** (~15KB gzipped with rc-slider)

## Migration from FilterBar

If migrating from the existing FilterBar component:

```jsx
// Old FilterBar approach
const [salaryMin, setSalaryMin] = useState(50); // Monthly in thousands
const [salaryMax, setSalaryMax] = useState(80);

// New SalaryRangeSlider approach
const handleRangeChange = ({ minLpa, maxLpa }) => {
  // Convert to your existing format if needed
  const monthlyMin = toMonthlyFromLpa(minLpa) / 1000; // Convert to thousands
  const monthlyMax = toMonthlyFromLpa(maxLpa) / 1000;
};
```

## License

MIT License - see LICENSE file for details.
