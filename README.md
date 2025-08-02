# Relevate - Job Portal

A modern job portal built with React, Node.js, and MySQL for connecting job seekers with employers.

## 🚀 Features

### For Job Seekers
- User registration and authentication
- Profile management with resume upload
- Browse and search jobs
- Apply to jobs with real-time status tracking
- View application history

### For Recruiters/Employers
- Company registration and management
- Job posting with detailed requirements
- View and manage applicants
- Accept/reject applications
- Export applicant data to CSV
- Company profile management

### General Features
- Responsive design with modern UI
- Real-time search and filtering
- Secure authentication with JWT
- File upload handling with Cloudinary
- Role-based access control

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **JWT** - Authentication
- **Multer** - File upload handling
- **Cloudinary** - Cloud storage


## Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd Relevate
```

### 2. Install dependencies
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Database Setup
1. Create a MySQL database named `jobportal`
2. Import the database schema:
```bash
mysql -u root -p jobportal < jobportal_tables.sql
```

### 4. Environment Variables

#### Backend (.env)
```env
PORT=3000
DB_NAME=jobportal
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=3306
SECRET_KEY=your_jwt_secret
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

### 5. Run the application

#### Start Backend Server
```bash
cd backend
npm start
```

#### Start Frontend Development Server
```bash
cd frontend
npm run dev
```

