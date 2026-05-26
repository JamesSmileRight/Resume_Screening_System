# AI Resume Screening System - Complete MERN Stack

A production-ready, MVP-friendly AI-powered resume screening system built with MongoDB, Express, React, and Node.js.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Complete Setup Guide](#complete-setup-guide)
- [API Documentation](#api-documentation)
- [Frontend Integration](#frontend-integration)
- [Features](#features)
- [Troubleshooting](#troubleshooting)

## 🎯 Project Overview

This system automates the resume screening process by:

1. **Job Criteria Definition** - Recruiters define job requirements and required skills
2. **Resume Upload** - Candidates upload PDF resumes
3. **Automatic Parsing** - PDFs are parsed to extract text
4. **Skill Matching** - Resume skills are matched against job requirements
5. **Scoring** - Candidates receive scores based on skill match percentage
6. **Dashboard** - View all analyzed candidates and statistics

**Scoring Logic:**
- Score ≥ 70 → **Selected**
- Score < 70 → **Rejected**

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js v14+
- **Framework**: Express.js
- **Database**: MongoDB Atlas
- **ODM**: Mongoose
- **File Upload**: Multer
- **PDF Parsing**: pdf-parse
- **CORS**: Enabled for frontend integration
- **Environment**: dotenv

### Frontend
- **UI Framework**: React
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS (existing)
- **Icons**: Lucide React (existing)

## 📂 Project Structure

```
Resume Screening System/
│
├── frontend/                           # React Frontend
│   ├── AIResumeScreening.jsx          # Main landing page
│   ├── JobCriteriaPage.jsx            # Job criteria form
│   ├── ResumeUploadPage.jsx           # Resume upload interface
│   ├── api-config.js                  # API configuration
│   ├── useApi-hook.js                 # Custom React hooks for API
│   ├── INTEGRATION_EXAMPLES.jsx       # Integration examples
│   ├── package.json                   # Frontend dependencies
│   └── .env                           # Frontend environment variables
│
├── backend/                            # Node.js Backend
│   ├── config/
│   │   └── db.js                      # MongoDB connection
│   │
│   ├── controllers/
│   │   ├── jobController.js           # Job CRUD operations
│   │   └── candidateController.js     # Resume upload & analysis
│   │
│   ├── models/
│   │   ├── Job.js                     # Job schema
│   │   └── Candidate.js               # Candidate schema
│   │
│   ├── routes/
│   │   ├── jobRoutes.js               # /api/job endpoints
│   │   └── candidateRoutes.js         # /api/candidates endpoints
│   │
│   ├── utils/
│   │   └── analyzeResume.js           # Resume analysis logic
│   │
│   ├── uploads/                       # PDF upload directory
│   │
│   ├── server.js                      # Main server file
│   ├── package.json                   # Backend dependencies
│   ├── .env.example                   # Environment template
│   ├── .env                           # Environment variables
│   ├── .gitignore                     # Git ignore rules
│   └── README.md                      # Backend documentation
│
├── API_INTEGRATION_GUIDE.md           # Frontend integration guide
├── QUICK_START_GUIDE.md               # Quick setup (15 minutes)
└── README.md                          # This file
```

## 🚀 Quick Start (15 minutes)

### Prerequisites
- Node.js v14+
- MongoDB Atlas account (free)
- npm or yarn

### Step 1: Setup MongoDB
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account → Create cluster → Copy connection string
3. Replace `<username>:<password>` and `<dbname>`

### Step 2: Setup Backend
```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add MongoDB URI
# MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname?retryWrites=true&w=majority

# Start server
npm run dev
```

Backend runs on `http://localhost:5000`

### Step 3: Setup Frontend
```bash
cd frontend

# Install axios
npm install axios

# Create .env file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Copy API helpers
# 1. Copy api-config.js to src/config/
# 2. Copy useApi-hook.js to src/hooks/

# Start frontend
npm start
```

Frontend runs on `http://localhost:3000`

## 📖 Complete Setup Guide

See [QUICK_START_GUIDE.md](./QUICK_START_GUIDE.md) for detailed step-by-step instructions.

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Job Endpoints

#### Create Job Criteria
```http
POST /api/job
Content-Type: application/json

{
  "jobTitle": "Senior React Developer",
  "requiredSkills": ["React", "TypeScript", "Node.js"],
  "minCGPA": 3.0,
  "minExperience": 2,
  "jobType": "full-time",
  "department": "Engineering"
}
```

#### Get Latest Job
```http
GET /api/job
```

#### Get All Jobs
```http
GET /api/job/all
```

#### Get Job by ID
```http
GET /api/job/:id
```

### Candidate Endpoints

#### Upload & Analyze Resume
```http
POST /api/candidates/upload
Content-Type: multipart/form-data

FormData:
- resume: [PDF file]
```

Response:
```json
{
  "success": true,
  "data": {
    "candidateId": "...",
    "candidateName": "John Doe",
    "email": "john@example.com",
    "score": 85,
    "status": "Selected",
    "matchedSkills": ["React", "TypeScript"],
    "missingSkills": ["Node.js"]
  }
}
```

#### Get All Candidates
```http
GET /api/candidates
```

#### Get Candidate Statistics
```http
GET /api/candidates/stats
```

#### Get Candidates by Status
```http
GET /api/candidates/status/:status
# status: "Selected", "Rejected", "Pending"
```

#### Get Candidate by ID
```http
GET /api/candidates/:id
```

#### Delete Candidate
```http
DELETE /api/candidates/:id
```

## 🔗 Frontend Integration

### 1. Setup API Configuration

Copy `frontend/api-config.js` to `src/config/api.js`:

```javascript
import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
});

export default API;
```

### 2. Setup API Hooks

Copy `frontend/useApi-hook.js` to `src/hooks/useApi.js` - provides:
- `useJobApi()` - Job CRUD operations
- `useCandidateApi()` - Resume upload & candidate queries

### 3. Use Hooks in Components

**Job Criteria Form:**
```javascript
import { useJobApi } from './hooks/useApi';

export function JobForm() {
  const { submitJobCriteria } = useJobApi();

  const handleSubmit = async () => {
    const response = await submitJobCriteria(payload);
    // Handle response
  };
}
```

**Resume Upload:**
```javascript
import { useCandidateApi } from './hooks/useApi';

export function ResumeUpload() {
  const { uploadResume } = useCandidateApi();

  const handleUpload = async (file) => {
    const response = await uploadResume(file, (progress) => {
      console.log('Upload progress:', progress);
    });
    // Handle response
  };
}
```

**Dashboard:**
```javascript
const { fetchCandidates, fetchCandidateStats } = useCandidateApi();

const [candidates, stats] = await Promise.all([
  fetchCandidates(),
  fetchCandidateStats()
]);
```

See [API_INTEGRATION_GUIDE.md](./API_INTEGRATION_GUIDE.md) for complete examples.

## ✨ Features

### ✅ Implemented
- [x] Resume PDF parsing
- [x] Automatic skill extraction
- [x] Skill matching against job requirements
- [x] Automatic scoring (0-100)
- [x] Candidate status determination (Selected/Rejected)
- [x] MongoDB Atlas integration
- [x] REST API with Express
- [x] CORS-enabled
- [x] Error handling
- [x] File upload with Multer
- [x] Environment configuration

### 🔄 Optional Enhancements
- [ ] User authentication & authorization
- [ ] Advanced resume parsing (DOCX, RTF)
- [ ] Machine learning-based skill matching
- [ ] Email notifications
- [ ] PDF export for candidates
- [ ] Advanced filtering & sorting
- [ ] Batch resume processing
- [ ] Bulk actions on candidates
- [ ] Analytics dashboard
- [ ] Interview scheduling

## 🗂️ Database Models

### Job Model
```javascript
{
  jobTitle: String,              // Required
  requiredSkills: [String],      // Array of skills
  minCGPA: Number,               // 0-4
  minExperience: Number,         // Years
  jobType: String,               // full-time, part-time, etc
  department: String,            // Engineering, Sales, etc
  description: String,           // Job description
  createdAt: Date,               // Auto-generated
  updatedAt: Date                // Auto-generated
}
```

### Candidate Model
```javascript
{
  candidateName: String,         // Extracted from resume
  resumeText: String,            // Full resume text
  resumeFile: String,            // Original filename
  matchedSkills: [String],       // Skills found in resume
  missingSkills: [String],       // Required skills not found
  score: Number,                 // 0-100
  status: String,                // Selected, Rejected, Pending
  email: String,                 // Extracted from resume
  phone: String,                 // Extracted from resume
  jobId: ObjectId,               // Reference to Job
  createdAt: Date,               // Auto-generated
  updatedAt: Date                // Auto-generated
}
```

## 🔧 Configuration

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/ai_resume_screening?retryWrites=true&w=majority
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🐛 Troubleshooting

### MongoDB Connection Failed
- Check MongoDB URI in `.env`
- Verify IP is whitelisted in MongoDB Atlas
- Ensure username/password are correct

### CORS Error
- Backend has CORS enabled by default
- Check API URL matches frontend `.env`
- Clear browser cache if needed

### PDF Upload Fails
- Ensure file is valid PDF
- File size must be < 10MB
- Try different PDF file

### Port Already in Use
**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -i :5000
kill -9 <PID>
```

## 📝 Scoring Logic

1. **Extract Skills** - From resume text
2. **Match Skills** - Against required skills
3. **Calculate Score** - (matched / total required) × 100 + bonus
4. **Determine Status** - Score ≥ 70 = Selected

Example:
```
Job requires: React, Node.js, MongoDB, TypeScript
Resume has: React, Node.js, TypeScript, JavaScript

Matched: React, Node.js, TypeScript = 3
Required: 4
Base Score: (3/4) × 100 = 75
Bonus: +10 for extra skill (JavaScript)
Final Score: 75 (min 100) = 75
Status: Selected ✅
```

## 📞 Support & Documentation

1. **Backend**: See `backend/README.md`
2. **Integration**: See `API_INTEGRATION_GUIDE.md`
3. **Quick Setup**: See `QUICK_START_GUIDE.md`

## 🚀 Deployment

### Backend Deployment Options
- **Heroku** (free tier available)
- **Railway** (recommended for Node.js)
- **Render**
- **DigitalOcean**

### Frontend Deployment Options
- **Vercel** (recommended for React)
- **Netlify**
- **GitHub Pages**
- **Surge**

**Database**: MongoDB Atlas (cloud-hosted, free tier)

## 📄 License

MIT License - Feel free to use this for learning and projects.

## 👨‍💼 About

Built for hackathons and MVPs. Simple, fast, and production-ready.

---

## 🎉 Quick Summary

| Component | Status | Location | Tech |
|-----------|--------|----------|------|
| Frontend | ✅ Ready | `/frontend` | React + Tailwind |
| Backend | ✅ Ready | `/backend` | Express + Mongoose |
| Database | ✅ Ready | MongoDB Atlas | Cloud |
| API Integration | ✅ Ready | `api-config.js` + Hooks | Axios |
| Documentation | ✅ Complete | Root directory | Markdown |

**Total Setup Time**: ~15 minutes  
**Lines of Backend Code**: ~600  
**API Endpoints**: 10+  
**Database Models**: 2  

---

**Start screening resumes like an AI! 🤖**
# Resume_Screening_System
