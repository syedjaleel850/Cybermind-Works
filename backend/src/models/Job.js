import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema(
  {
    company: { type: String, required: true },
    role: { type: String, required: true },
    location: { type: String },
    jobType: { type: String, default: 'FullTime' },
    experience: { type: String, default: '1-3 yr Exp' },
    workMode: { type: String, default: 'Onsite' },
    salary: { type: String, default: '12LPA' },
    salaryMin: { type: Number },
    salaryMax: { type: Number },
    deadline: { type: Date },
    postedAgo: { type: String, default: '24h Ago' },
    summary: { type: [String], default: [] },
    description: { type: String },
    logo: { type: String }, // filename in frontend src/assets, e.g., amazon.png
  },
  { timestamps: true }
);

const Job = mongoose.model('Job', JobSchema);
export default Job;


