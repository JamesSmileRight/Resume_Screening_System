# AI Resume Screening System - Backend

A fast and simple Node.js backend for AI-powered resume screening and candidate matching.

## 🚀 Features

- **Resume Upload & Parsing**: Upload PDF resumes and extract text automatically
- **Skill Matching**: Intelligent skill extraction and matching against job requirements
- **Scoring System**: Automated candidate scoring based on matched skills
- **MongoDB Integration**: Persistent storage of jobs and candidates
- **REST API**: Clean, RESTful API endpoints for job criteria and resume analysis
- **CORS Enabled**: Ready for frontend integration

## 📋 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas
- **ODM**: Mongoose
- **File Upload**: Multer
- **PDF Parsing**: pdf-parse
- **Utilities**: CORS, dotenv

## 📂 Project Structure

```
backend/
├── config/
│   └── db.js                    # MongoDB connection setup
├── controllers/
│   ├── jobController.js         # Job criteria management
│   └── candidateController.js   # Resume upload & analysis
├── models/
│   ├── Job.js                   # Job schema
│   └── Candidate.js             # Candidate schema
├── routes/
│   ├── jobRoutes.js             # Job routes
│   └── candidateRoutes.js       # Candidate routes
├── utils/
│   └── analyzeResume.js         # Resume analysis utilities
├── uploads/                      # Uploaded PDF files storage
├── server.js                     # Main server file
├── package.json                  # Dependencies & scripts
├── .env.example                  # Environment variables template
└── .gitignore                    # Git ignore rules
```

## 🔧 Installation & Setup

### 1. Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (free tier available)
- npm or yarn package manager

### 2. Clone or Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install
```

### 3. Configure MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<username>`, `<password>`, and `<dbname>` in the string

### 4. Setup Environment Variables

Create a `.env` file in the backend directory:

```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your MongoDB URI
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ai_resume_screening?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

### 5. Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### 1. Job Criteria Management

#### Create/Update Job Criteria
```http
POST /api/job
Content-Type: application/json

{
  "jobTitle": "Senior Full-Stack Developer",
  "requiredSkills": ["React", "Node.js", "MongoDB", "JavaScript"],
  "minCGPA": 3.0,
  "minExperience": 3,
  "jobType": "full-time",
  "department": "Engineering",
  "description": "We are looking for..."
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Job criteria saved successfully",
  "data": {
    "id": "64f8a1b2c3d4e5f6g7h8i9j0",
    "jobTitle": "Senior Full-Stack Developer",
    "requiredSkills": ["React", "Node.js", "MongoDB", "JavaScript"]
  }
}
```

#### Get Latest Job Criteria
```http
GET /api/job
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "64f8a1b2c3d4e5f6g7h8i9j0",
    "jobTitle": "Senior Full-Stack Developer",
    "requiredSkills": ["React", "Node.js", "MongoDB", "JavaScript"],
    "minCGPA": 3.0,
    "minExperience": 3,
    "jobType": "full-time",
    "department": "Engineering",
    "createdAt": "2024-05-26T10:30:00Z"
  }
}
```

#### Get All Jobs
```http
GET /api/job/all
```

#### Get Job by ID
```http
GET /api/job/:id
```

### 2. Resume Upload & Candidate Management

#### Upload and Analyze Resume
```http
POST /api/candidates/upload
Content-Type: multipart/form-data

FormData:
- resume: [PDF file]
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Resume analyzed successfully",
  "data": {
    "candidateId": "64f8a1b2c3d4e5f6g7h8i9j0",
    "candidateName": "John Doe",
    "email": "john@example.com",
    "phone": "+1 (555) 123-4567",
    "matchedSkills": ["React", "Node.js", "JavaScript"],
    "missingSkills": ["MongoDB"],
    "score": 75,
    "status": "Selected",
    "jobId": "64f8a1b2c3d4e5f6g7h8i9j0",
    "jobTitle": "Senior Full-Stack Developer"
  }
}
```

#### Get All Candidates
```http
GET /api/candidates
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "64f8a1b2c3d4e5f6g7h8i9j0",
      "candidateName": "John Doe",
      "email": "john@example.com",
      "score": 75,
      "status": "Selected",
      "matchedSkills": ["React", "Node.js"],
      "missingSkills": ["MongoDB"],
      "createdAt": "2024-05-26T10:30:00Z"
    }
  ],
  "count": 1
}
```

#### Get Candidate Statistics
```http
GET /api/candidates/stats
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "totalCandidates": 10,
    "selected": 7,
    "rejected": 2,
    "pending": 1,
    "averageScore": 72,
    "maxScore": 95,
    "minScore": 45
  }
}
```

#### Get Candidates by Status
```http
GET /api/candidates/status/:status
# status: "Selected", "Rejected", or "Pending"
```

#### Get Candidate by ID
```http
GET /api/candidates/:id
```

#### Delete Candidate
```http
DELETE /api/candidates/:id
```

## 🔄 Frontend Integration

### Example: Using Axios in React

#### 1. Job Criteria Form

```javascript
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

async function submitJobCriteria(formData) {
  try {
    const response = await axios.post(`${API_BASE}/job`, {
      jobTitle: formData.jobTitle,
      requiredSkills: formData.skills,
      minCGPA: parseFloat(formData.minCGPA),
      minExperience: parseFloat(formData.minExperience),
      jobType: formData.jobType,
      department: formData.department,
      description: formData.description,
    });

    console.log('✅ Job saved:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error:', error.response?.data);
    throw error;
  }
}
```

#### 2. Resume Upload

```javascript
async function uploadResume(pdfFile) {
  try {
    const formData = new FormData();
    formData.append('resume', pdfFile);

    const response = await axios.post(
      `${API_BASE}/candidates/upload`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          console.log(`Upload progress: ${percentCompleted}%`);
        },
      }
    );

    console.log('✅ Resume analyzed:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error:', error.response?.data);
    throw error;
  }
}
```

#### 3. Fetch Candidates

```javascript
async function fetchCandidates() {
  try {
    const response = await axios.get(`${API_BASE}/candidates`);
    console.log('✅ Candidates:', response.data);
    return response.data.data;
  } catch (error) {
    console.error('❌ Error:', error.response?.data);
    throw error;
  }
}
```

## 🎯 Scoring Logic

The scoring system works as follows:

1. **Skill Matching**: Resumes are parsed to extract skills
2. **Score Calculation**: 
   - Each matched required skill adds to the score
   - Maximum score: 100
   - Bonus points for additional skills (up to 20 bonus points)
3. **Status Determination**:
   - Score ≥ 70: **Selected**
   - Score < 70: **Rejected**

## 📊 Sample Workflow

1. **Recruiter creates job criteria**
   ```
   Job Title: Senior React Developer
   Required Skills: [React, JavaScript, TypeScript, CSS]
   Min CGPA: 3.2
   Min Experience: 2 years
   ```

2. **Candidate uploads resume (PDF)**
   - Backend extracts text from PDF
   - System identifies: React, JavaScript, CSS (3/4 skills matched)
   - Score calculated: 75
   - Status: Selected

3. **Results displayed**
   - Candidate listed on dashboard
   - Matched and missing skills shown
   - Score and status visible

## 🛠️ Troubleshooting

### Issue: "MongoDB connection failed"
- **Solution**: Check your MongoDB URI in `.env`
- Ensure IP is whitelisted in MongoDB Atlas
- Verify username and password

### Issue: "CORS error"
- **Solution**: CORS is already enabled for all origins
- If still facing issues, check proxy settings

### Issue: "PDF parsing fails"
- **Solution**: Ensure PDF is not corrupted
- Maximum file size: 10MB
- Only PDF files are allowed

### Issue: "Port already in use"
- **Solution**: Change PORT in `.env` or kill the process using the port
- ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

## 📝 Database Schema

### Job Model
```javascript
{
  jobTitle: String,              // e.g., "Senior React Developer"
  requiredSkills: [String],      // ["React", "JavaScript"]
  minCGPA: Number,               // 0-4
  minExperience: Number,         // Years
  jobType: String,               // "full-time", "part-time", etc
  department: String,            // "Engineering", "Design", etc
  description: String,           // Job description
  createdAt: Date,               // Auto-generated
  updatedAt: Date                // Auto-generated
}
```

### Candidate Model
```javascript
{
  candidateName: String,         // Extracted from resume
  resumeText: String,            // Full text from PDF
  resumeFile: String,            // Original filename
  matchedSkills: [String],       // Skills matched with job
  missingSkills: [String],       // Skills not in resume
  score: Number,                 // 0-100
  status: String,                // "Selected", "Rejected", "Pending"
  email: String,                 // Extracted from resume
  phone: String,                 // Extracted from resume
  jobId: ObjectId,               // Reference to Job
  createdAt: Date,               // Auto-generated
  updatedAt: Date                // Auto-generated
}
```

## 🚀 Next Steps

1. ✅ Backend setup complete
2. 📡 Integrate frontend with API endpoints
3. 🎨 Add frontend UI components for API calls
4. 📊 Display results on dashboard
5. 🔐 Add authentication (optional for production)

## 📞 Support

For issues or questions:
1. Check the API documentation above
2. Review error messages in console
3. Verify `.env` configuration
4. Check MongoDB Atlas connection settings

## 📄 License

MIT License

---

**Built with ❤️ for hackathons and MVPs**
