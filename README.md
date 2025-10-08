# Cybermind Works - Job Portal Application

A modern, full-stack job portal application built with React, Node.js, and MongoDB. Features a responsive design that works seamlessly across all devices, from mobile to desktop.

## 🚀 Features

### Frontend
- **Responsive Design**: Mobile-first approach with breakpoints for all screen sizes
- **Modern UI**: Clean, professional interface matching Figma specifications
- **Advanced Filtering**: Search by job title, location, job type, and salary range
- **Interactive Components**: Custom salary range slider, mobile hamburger menu
- **Real-time Search**: Dynamic job filtering with instant results
- **Accessibility**: ARIA labels and semantic HTML for better accessibility

### Backend
- **RESTful API**: Clean API endpoints for job management
- **MongoDB Integration**: Robust database operations with Mongoose ODM
- **Advanced Filtering**: Complex query handling for job search
- **Error Handling**: Comprehensive error handling and validation
- **CORS Enabled**: Cross-origin resource sharing for frontend integration

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (1 column layout)
- **Tablet**: 640px - 1024px (2 columns layout)
- **Desktop**: 1024px - 1280px (3 columns layout)
- **XL Desktop**: > 1280px (4 columns layout)

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/syedjaleel850/Cybermind-Works.git
   cd Cybermind-Works
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Create .env file
   echo "MONGODB_URI=mongodb://localhost:27017/jobportal" > .env
   echo "PORT=5000" >> .env
   
   # Start the server
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   
   # Start the development server
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## 📁 Project Structure

```
cybermind-works/
├── backend/
│   ├── models/
│   │   └── Job.js              # Job data model
│   ├── routes/
│   │   └── jobs.js             # Job API routes
│   ├── server.js               # Express server setup
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── NavBar.jsx      # Navigation component
│   │   │   ├── FilterBar.jsx   # Search and filter component
│   │   │   ├── JobList.jsx     # Job listings container
│   │   │   ├── JobCard.jsx     # Individual job card
│   │   │   ├── CreateJobModal.jsx # Job creation modal
│   │   │   └── SalaryRangeSlider.jsx # Custom salary slider
│   │   ├── services/
│   │   │   └── api.js          # API service functions
│   │   ├── assets/             # Images and icons
│   │   ├── App.jsx             # Main application component
│   │   └── main.jsx            # Application entry point
│   ├── public/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🎨 Design Features

### Navigation
- **Desktop**: Horizontal navigation with centered logo and menu items
- **Mobile**: Collapsible hamburger menu with smooth transitions
- **Responsive**: Adapts seamlessly between screen sizes

### Filter System
- **Desktop**: Horizontal filter bar with dividers
- **Mobile**: Stacked filter cards for easy touch interaction
- **Real-time**: Instant filtering as users type or select options

### Job Cards
- **Responsive Grid**: Automatically adjusts columns based on screen size
- **Hover Effects**: Smooth transitions and visual feedback
- **Consistent Spacing**: Proper margins and padding across all devices

## 🔧 API Endpoints

### Jobs
- `GET /api/jobs` - Get all jobs with optional filtering
- `POST /api/jobs` - Create a new job
- `PUT /api/jobs/:id` - Update a job
- `DELETE /api/jobs/:id` - Delete a job

### Query Parameters (for filtering)
- `query` - Search in job title and description
- `location` - Filter by job location
- `type` - Filter by job type (FullTime, PartTime, Contract, Internship)
- `salaryMin` - Minimum salary (in LPA)
- `salaryMax` - Maximum salary (in LPA)

## 🎯 Key Components

### SalaryRangeSlider
Custom React component for salary range selection with:
- Dual thumb slider
- Real-time value updates
- LPA to monthly conversion
- Responsive design

### FilterBar
Advanced filtering component featuring:
- Search input with debouncing
- Location dropdown
- Job type selection
- Salary range slider
- Mobile-responsive layout

### JobCard
Professional job listing card with:
- Company logo display
- Job details (title, location, salary, experience)
- Responsive typography
- Hover animations

## 🚀 Deployment

### Frontend (Netlify/Vercel)
```bash
cd frontend
npm run build
# Deploy the dist/ folder
```

### Backend (Heroku/Railway)
```bash
cd backend
# Set environment variables
# Deploy using your preferred platform
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Syed Jaleel**
- GitHub: [@syedjaleel850](https://github.com/syedjaleel850)
- LinkedIn: [Your LinkedIn Profile]

## 🙏 Acknowledgments

- Design inspiration from modern job portal platforms
- Icons provided by Lucide React
- UI components styled with Tailwind CSS

---

**Built with ❤️ by Syed Jaleel**
