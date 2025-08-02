// User Queries
export const USER_QUERIES = {
    // Find user by email
    FIND_BY_EMAIL: 'SELECT * FROM users WHERE email = ?',
    
    // Find user by ID
    FIND_BY_ID: 'SELECT * FROM users WHERE id = ?',
    
    // Create new user
    CREATE: 'INSERT INTO users (fullname, email, phoneNumber, password, role, bio, skills, resume, resumeOriginalName, profilePhoto) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    
    // Update user profile
    UPDATE: 'UPDATE users SET fullname = ?, email = ?, phoneNumber = ?, bio = ?, skills = ?, resume = ?, resumeOriginalName = ? WHERE id = ?',
    
    // Update user profile photo
    UPDATE_PHOTO: 'UPDATE users SET profilePhoto = ? WHERE id = ?',
    
    // Get all users
    GET_ALL: 'SELECT * FROM users ORDER BY createdAt DESC',
    
    // Get users by role
    GET_BY_ROLE: 'SELECT * FROM users WHERE role = ? ORDER BY createdAt DESC'
};

// Company Queries
export const COMPANY_QUERIES = {
    // Create new company
    CREATE: 'INSERT INTO companies (name, description, website, location, logo, userId) VALUES (?, ?, ?, ?, ?, ?)',
    
    // Get company by ID with user info
    GET_BY_ID: `
        SELECT c.*, u.fullname as ownerName, u.email as ownerEmail 
        FROM companies c 
        LEFT JOIN users u ON c.userId = u.id 
        WHERE c.id = ?
    `,
    
    // Get all companies with user info
    GET_ALL: `
        SELECT c.*, u.fullname as ownerName, u.email as ownerEmail 
        FROM companies c 
        LEFT JOIN users u ON c.userId = u.id 
        ORDER BY c.createdAt DESC
    `,
    
    // Get companies by user ID
    GET_BY_USER: `
        SELECT c.*, u.fullname as ownerName, u.email as ownerEmail 
        FROM companies c 
        LEFT JOIN users u ON c.userId = u.id 
        WHERE c.userId = ?
        ORDER BY c.createdAt DESC
    `,
    
    // Update company
    UPDATE: 'UPDATE companies SET name = ?, description = ?, website = ?, location = ?, logo = ? WHERE id = ?',
    
    // Delete company
    DELETE: 'DELETE FROM companies WHERE id = ?',
    
    // Check if company name exists
    CHECK_NAME_EXISTS: 'SELECT id FROM companies WHERE name = ?'
};

// Job Queries
export const JOB_QUERIES = {
    // Create new job
    CREATE: 'INSERT INTO jobs (title, description, requirements, salary, experienceLevel, location, jobType, position, companyId, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    
    // Get job by ID with company and creator info
    GET_BY_ID: `
        SELECT j.*, 
               c.name as companyName, c.description as companyDescription, c.website as companyWebsite, 
               c.location as companyLocation, c.logo as companyLogo,
               u.fullname as creatorName, u.email as creatorEmail
        FROM jobs j
        LEFT JOIN companies c ON j.companyId = c.id
        LEFT JOIN users u ON j.created_by = u.id
        WHERE j.id = ?
    `,
    
    // Get all jobs with company and creator info
    GET_ALL: `
        SELECT j.*, 
               c.name as companyName, c.description as companyDescription, c.website as companyWebsite, 
               c.location as companyLocation, c.logo as companyLogo,
               u.fullname as creatorName, u.email as creatorEmail
        FROM jobs j
        LEFT JOIN companies c ON j.companyId = c.id
        LEFT JOIN users u ON j.created_by = u.id
        ORDER BY j.createdAt DESC
    `,
    
    // Get jobs by company ID
    GET_BY_COMPANY: `
        SELECT j.*, 
               c.name as companyName, c.description as companyDescription, c.website as companyWebsite, 
               c.location as companyLocation, c.logo as companyLogo,
               u.fullname as creatorName, u.email as creatorEmail
        FROM jobs j
        LEFT JOIN companies c ON j.companyId = c.id
        LEFT JOIN users u ON j.created_by = u.id
        WHERE j.companyId = ?
        ORDER BY j.createdAt DESC
    `,
    
    // Get jobs by creator
    GET_BY_CREATOR: `
        SELECT j.*, 
               c.name as companyName, c.description as companyDescription, c.website as companyWebsite, 
               c.location as companyLocation, c.logo as companyLogo,
               u.fullname as creatorName, u.email as creatorEmail
        FROM jobs j
        LEFT JOIN companies c ON j.companyId = c.id
        LEFT JOIN users u ON j.created_by = u.id
        WHERE j.created_by = ?
        ORDER BY j.createdAt DESC
    `,
    
    // Update job
    UPDATE: `
        UPDATE jobs 
        SET title = ?, 
            description = ?, 
            requirements = ?, 
            salary = ?, 
            experienceLevel = ?, 
            location = ?, 
            jobType = ?, 
            position = ?, 
            companyId = ?,
            updatedAt = CURRENT_TIMESTAMP
        WHERE id = ?
    `,
    
    // Search jobs with filters
    SEARCH: `
        SELECT j.*, 
               c.name as companyName, c.description as companyDescription, c.website as companyWebsite, 
               c.location as companyLocation, c.logo as companyLogo,
               u.fullname as creatorName, u.email as creatorEmail
        FROM jobs j
        LEFT JOIN companies c ON j.companyId = c.id
        LEFT JOIN users u ON j.created_by = u.id
        WHERE 1=1
        -- Add dynamic WHERE conditions based on filters
        ORDER BY j.createdAt DESC
    `,
    
    // Delete job
    DELETE: 'DELETE FROM jobs WHERE id = ?',
    
    // Get latest jobs (limit)
    GET_LATEST: `
        SELECT j.*, 
               c.name as companyName, c.description as companyDescription, c.website as companyWebsite, 
               c.location as companyLocation, c.logo as companyLogo,
               u.fullname as creatorName, u.email as creatorEmail
        FROM jobs j
        LEFT JOIN companies c ON j.companyId = c.id
        LEFT JOIN users u ON j.created_by = u.id
        ORDER BY j.createdAt DESC
        LIMIT ?
    `
};

// Application Queries
export const APPLICATION_QUERIES = {
    // Create new application
    CREATE: 'INSERT INTO applications (jobId, applicantId) VALUES (?, ?)',
    
    // Get application by ID with job and applicant info
    GET_BY_ID: `
        SELECT a.*,
               j.title as jobTitle, j.description as jobDescription, j.salary as jobSalary,
               j.location as jobLocation, j.jobType as jobType,
               c.name as companyName, c.logo as companyLogo,
               u.fullname as applicantName, u.email as applicantEmail, u.profilePhoto as applicantPhoto
        FROM applications a
        LEFT JOIN jobs j ON a.jobId = j.id
        LEFT JOIN companies c ON j.companyId = c.id
        LEFT JOIN users u ON a.applicantId = u.id
        WHERE a.id = ?
    `,
    
    // Get all applications with job and applicant info
    GET_ALL: `
        SELECT a.*,
               j.title as jobTitle, j.description as jobDescription, j.salary as jobSalary,
               j.location as jobLocation, j.jobType as jobType,
               c.name as companyName, c.logo as companyLogo,
               u.fullname as applicantName, u.email as applicantEmail, u.profilePhoto as applicantPhoto
        FROM applications a
        LEFT JOIN jobs j ON a.jobId = j.id
        LEFT JOIN companies c ON j.companyId = c.id
        LEFT JOIN users u ON a.applicantId = u.id
        ORDER BY a.createdAt DESC
    `,
    
    // Get applications by job ID
    GET_BY_JOB: `
        SELECT 
            a.*,
            j.title as jobTitle, 
            j.description as jobDescription, 
            j.salary as jobSalary,
            j.location as jobLocation, 
            j.jobType as jobType,
            c.name as companyName, 
            c.logo as companyLogo,
            u.id as applicantId,
            u.fullname as fullname, 
            u.email as email, 
            u.phoneNumber as phoneNumber,
            u.resume as resume,
            u.resumeOriginalName as resumeOriginalName,
            u.profilePhoto as profilePhoto
        FROM applications a
        LEFT JOIN jobs j ON a.jobId = j.id
        LEFT JOIN companies c ON j.companyId = c.id
        LEFT JOIN users u ON a.applicantId = u.id
        WHERE a.jobId = ?
        ORDER BY a.createdAt DESC
    `,
    
    // Get applications by applicant ID
    GET_BY_APPLICANT: `
        SELECT a.*,
               j.title as jobTitle, j.description as jobDescription, j.salary as jobSalary,
               j.location as jobLocation, j.jobType as jobType,
               c.name as companyName, c.logo as companyLogo,
               u.fullname as applicantName, u.email as applicantEmail, u.profilePhoto as applicantPhoto
        FROM applications a
        LEFT JOIN jobs j ON a.jobId = j.id
        LEFT JOIN companies c ON j.companyId = c.id
        LEFT JOIN users u ON a.applicantId = u.id
        WHERE a.applicantId = ?
        ORDER BY a.createdAt DESC
    `,
    
    // Update application status
    UPDATE_STATUS: 'UPDATE applications SET status = ? WHERE id = ?',
    
    // Check if user already applied to job
    CHECK_EXISTS: 'SELECT id FROM applications WHERE jobId = ? AND applicantId = ?',
    
    // Get applications by status
    GET_BY_STATUS: `
        SELECT a.*,
               j.title as jobTitle, j.description as jobDescription, j.salary as jobSalary,
               j.location as jobLocation, j.jobType as jobType,
               c.name as companyName, c.logo as companyLogo,
               u.fullname as applicantName, u.email as applicantEmail, u.profilePhoto as applicantPhoto
        FROM applications a
        LEFT JOIN jobs j ON a.jobId = j.id
        LEFT JOIN companies c ON j.companyId = c.id
        LEFT JOIN users u ON a.applicantId = u.id
        WHERE a.status = ?
        ORDER BY a.createdAt DESC
    `
};

// Dashboard/Statistics Queries
export const DASHBOARD_QUERIES = {
    // Get total counts
    GET_COUNTS: `
        SELECT 
            (SELECT COUNT(*) FROM users WHERE role = 'student') as totalStudents,
            (SELECT COUNT(*) FROM users WHERE role = 'recruiter') as totalRecruiters,
            (SELECT COUNT(*) FROM companies) as totalCompanies,
            (SELECT COUNT(*) FROM jobs) as totalJobs,
            (SELECT COUNT(*) FROM applications) as totalApplications,
            (SELECT COUNT(*) FROM applications WHERE status = 'pending') as pendingApplications,
            (SELECT COUNT(*) FROM applications WHERE status = 'accepted') as acceptedApplications,
            (SELECT COUNT(*) FROM applications WHERE status = 'rejected') as rejectedApplications
    `,
    
    // Get recent activities
    GET_RECENT_ACTIVITIES: `
        SELECT 'job' as type, j.id, j.title as name, j.createdAt, c.name as companyName
        FROM jobs j
        LEFT JOIN companies c ON j.companyId = c.id
        UNION ALL
        SELECT 'application' as type, a.id, CONCAT(u.fullname, ' applied to ', j.title) as name, a.createdAt, c.name as companyName
        FROM applications a
        LEFT JOIN jobs j ON a.jobId = j.id
        LEFT JOIN companies c ON j.companyId = c.id
        LEFT JOIN users u ON a.applicantId = u.id
        ORDER BY createdAt DESC
        LIMIT 10
    `,
    
    // Get jobs by location
    GET_JOBS_BY_LOCATION: `
        SELECT location, COUNT(*) as count
        FROM jobs
        GROUP BY location
        ORDER BY count DESC
    `,
    
    // Get applications by status
    GET_APPLICATIONS_BY_STATUS: `
        SELECT status, COUNT(*) as count
        FROM applications
        GROUP BY status
    `
};
