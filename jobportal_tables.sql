-- JobPortal Tables and Data
create database jobportal; 
use jobportal;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullname VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phoneNumber BIGINT NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('student', 'recruiter') NOT NULL,
    bio TEXT,
    skills JSON,
    resume VARCHAR(500),
    resumeOriginalName VARCHAR(255),
    profilePhoto VARCHAR(500) DEFAULT "",
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Companies table
CREATE TABLE companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    website VARCHAR(255),
    location VARCHAR(255),
    logo VARCHAR(500),
    userId INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

-- Jobs table
CREATE TABLE jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    requirements JSON,
    salary INT NOT NULL,
    experienceLevel INT NOT NULL,
    location VARCHAR(255) NOT NULL,
    jobType VARCHAR(100) NOT NULL,
    position INT NOT NULL,
    companyId INT NOT NULL,
    created_by INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (companyId) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

-- Applications table
CREATE TABLE applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    jobId INT NOT NULL,
    applicantId INT NOT NULL,
    status ENUM('pending', 'accepted', 'rejected') NOT NULL DEFAULT 'pending',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (jobId) REFERENCES jobs(id) ON DELETE CASCADE,
    FOREIGN KEY (applicantId) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_application (jobId, applicantId)
);

-- Sample Data

-- Insert sample users
INSERT INTO users (fullname, email, phoneNumber, password, role, bio, skills, profilePhoto) VALUES
('John Doe', 'john.doe@example.com', 9876543210, '$2a$10$hashedpassword123', 'student', 'Passionate software developer with 3 years of experience in React and Node.js', '["JavaScript", "React", "Node.js", "MongoDB"]', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'),
('Jane Smith', 'jane.smith@example.com', 9876543211, '$2a$10$hashedpassword456', 'student', 'Full-stack developer specializing in modern web technologies', '["Python", "Django", "React", "PostgreSQL"]', 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'),
('Mike Johnson', 'mike.johnson@techcorp.com', 9876543212, '$2a$10$hashedpassword789', 'recruiter', 'HR Manager at TechCorp with 5 years of experience in tech recruitment', NULL, 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'),
('Sarah Wilson', 'sarah.wilson@innovate.com', 9876543213, '$2a$10$hashedpassword012', 'recruiter', 'Talent Acquisition Specialist at InnovateTech', NULL, 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'),
('Alex Brown', 'alex.brown@example.com', 9876543214, '$2a$10$hashedpassword345', 'student', 'Frontend developer with expertise in modern CSS and JavaScript frameworks', '["HTML", "CSS", "JavaScript", "Vue.js", "Tailwind CSS"]', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'),
('Emily Davis', 'emily.davis@example.com', 9876543215, '$2a$10$hashedpassword678', 'student', 'Backend developer with strong knowledge in Java and Spring Boot', '["Java", "Spring Boot", "MySQL", "Docker", "AWS"]', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face');

-- Insert sample companies
INSERT INTO companies (name, description, website, location, logo, userId) VALUES
('TechCorp', 'Leading technology company specializing in innovative software solutions for businesses worldwide. We focus on creating cutting-edge applications that drive digital transformation.', 'https://techcorp.com', 'Bangalore, Karnataka', 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop', 3),
('InnovateTech', 'A forward-thinking tech startup building the next generation of AI-powered applications. We believe in pushing the boundaries of what\'s possible with technology.', 'https://innovatetech.com', 'Mumbai, Maharashtra', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=200&fit=crop', 4),
('Digital Solutions Inc', 'Comprehensive digital agency providing web development, mobile apps, and digital marketing services to clients across various industries.', 'https://digitalsolutions.com', 'Hyderabad, Telangana', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=200&h=200&fit=crop', 3),
('CloudTech Systems', 'Cloud infrastructure and DevOps company helping businesses scale their operations with modern cloud technologies and automation.', 'https://cloudtech.com', 'Pune, Maharashtra', 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=200&h=200&fit=crop', 4);

-- Insert sample jobs
INSERT INTO jobs (title, description, requirements, salary, experienceLevel, location, jobType, position, companyId, created_by) VALUES
('Senior Frontend Developer', 'We are looking for an experienced Frontend Developer to join our team and help build amazing user experiences. You will work with React, TypeScript, and modern CSS frameworks.', '["React", "TypeScript", "CSS3", "Git", "REST APIs"]', 12, 5, 'Bangalore, Karnataka', 'Full-time', 2, 1, 3),
('Backend Engineer', 'Join our backend team to build scalable APIs and microservices. Experience with Node.js, databases, and cloud platforms is required.', '["Node.js", "Express", "MongoDB", "AWS", "Docker"]', 11, 3, 'Mumbai, Maharashtra', 'Full-time', 1, 2, 4),
('Full Stack Developer', 'We need a versatile developer who can work on both frontend and backend. Experience with modern JavaScript frameworks and databases is essential.', '["JavaScript", "React", "Node.js", "PostgreSQL", "GraphQL"]', 9.5, 2, 'Hyderabad, Telangana', 'Full-time', 3, 3, 3),
('DevOps Engineer', 'Help us build and maintain our cloud infrastructure. Experience with AWS, Docker, Kubernetes, and CI/CD pipelines is required.', '["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform"]', 13, 4, 'Pune, Maharashtra', 'Full-time', 1, 4, 4),
('UI/UX Designer', 'Create beautiful and intuitive user interfaces. Experience with design tools and user research methodologies is required.', '["Figma", "Adobe Creative Suite", "User Research", "Prototyping", "Design Systems"]', 8.5, 3, 'Delhi, NCR', 'Full-time', 1, 1, 3),
('Data Scientist', 'Work with large datasets to extract insights and build machine learning models. Experience with Python, SQL, and ML libraries is required.', '["Python", "SQL", "Pandas", "Scikit-learn", "TensorFlow"]', 14, 4, 'Chennai, Tamil Nadu', 'Full-time', 2, 2, 4),
('Mobile App Developer', 'Develop native and cross-platform mobile applications. Experience with React Native, Flutter, or native iOS/Android development.', '["React Native", "Flutter", "JavaScript", "Mobile UI/UX", "App Store"]', 10, 3, 'Gurgaon, Haryana', 'Full-time', 2, 3, 3),
('Product Manager', 'Lead product development from ideation to launch. Experience with agile methodologies and product analytics is required.', '["Product Strategy", "Agile", "Analytics", "User Research", "Roadmapping"]', 11.5, 5, 'Noida, Uttar Pradesh', 'Full-time', 1, 4, 4);

-- Insert sample applications
INSERT INTO applications (jobId, applicantId, status) VALUES
(1, 1, 'pending'),
(1, 2, 'accepted'),
(2, 1, 'rejected'),
(2, 5, 'pending'),
(3, 2, 'pending'),
(3, 6, 'accepted'),
(4, 1, 'pending'),
(5, 2, 'pending'),
(6, 5, 'accepted'),
(7, 6, 'pending'),
(8, 1, 'rejected');

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_companies_name ON companies(name);
CREATE INDEX idx_companies_userId ON companies(userId);
CREATE INDEX idx_jobs_companyId ON jobs(companyId);
CREATE INDEX idx_jobs_created_by ON jobs(created_by);
CREATE INDEX idx_jobs_location ON jobs(location);
CREATE INDEX idx_jobs_jobType ON jobs(jobType);
CREATE INDEX idx_applications_jobId ON applications(jobId);
CREATE INDEX idx_applications_applicantId ON applications(applicantId);
CREATE INDEX idx_applications_status ON applications(status);

-- Show table information
SHOW TABLES;

-- Show sample data
SELECT 'Users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'Companies', COUNT(*) FROM companies
UNION ALL
SELECT 'Jobs', COUNT(*) FROM jobs
UNION ALL
SELECT 'Applications', COUNT(*) FROM applications; 