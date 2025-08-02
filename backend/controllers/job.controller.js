import { executeQuery } from "../utils/db.js";
import { JOB_QUERIES } from "../models/queries.js";

// admin post krega job
export const postJob = async (req, res) => {
    try {
        const { title, description, requirements, salary, location, jobType, experience, position, companyId } = req.body;
        const userId = req.id;

        if (!title || !description || !requirements || !salary || !location || !jobType || !experience || !position || !companyId) {
            return res.status(400).json({
                message: "Something is missing.",
                success: false
            })
        };
        
        // Create new job
        const result = await executeQuery(JOB_QUERIES.CREATE, [
            title,
            description,
            JSON.stringify(requirements.split(",")),
            Number(salary),
            experience,
            location,
            jobType,
            position,
            companyId,
            userId
        ]);
        
        const job = {
            id: result.insertId,
            title,
            description,
            requirements: requirements.split(","),
            salary: Number(salary),
            location,
            jobType,
            experienceLevel: experience,
            position,
            companyId,
            created_by: userId
        };
        
        return res.status(201).json({
            message: "New job created successfully.",
            job,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}

// student k liye
export const getAllJobs = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        
        let query = JOB_QUERIES.GET_ALL;
        let params = [];
        
        if (keyword) {
            query = `
                SELECT j.*, 
                       c.name as companyName, c.description as companyDescription, c.website as companyWebsite, 
                       c.location as companyLocation, c.logo as companyLogo,
                       u.fullname as creatorName, u.email as creatorEmail
                FROM jobs j
                LEFT JOIN companies c ON j.companyId = c.id
                LEFT JOIN users u ON j.created_by = u.id
                WHERE j.title LIKE ? OR j.description LIKE ?
                ORDER BY j.createdAt DESC
            `;
            params = [`%${keyword}%`, `%${keyword}%`];
        }
        
        const jobs = await executeQuery(query, params);
        
        if (!jobs || jobs.length === 0) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}

// student
export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const jobs = await executeQuery(JOB_QUERIES.GET_BY_ID, [jobId]);
        
        if (!jobs || jobs.length === 0) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            })
        };
        
        const job = jobs[0];
        
        // Get applications for this job
        const applications = await executeQuery(`
            SELECT a.*, u.fullname as applicantName, u.email as applicantEmail, u.profilePhoto as applicantPhoto
            FROM applications a
            LEFT JOIN users u ON a.applicantId = u.id
            WHERE a.jobId = ?
            ORDER BY a.createdAt DESC
        `, [jobId]);
        
        job.applications = applications;
        
        return res.status(200).json({ job, success: true });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}

// admin kitne job create kra hai abhi tk
export const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.id;
        const jobs = await executeQuery(JOB_QUERIES.GET_BY_CREATOR, [adminId]);
        
        if (!jobs || jobs.length === 0) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}

export const updateJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        const { title, description, requirements, salary, location, jobType, experience, position, companyId } = req.body;
        const userId = req.id;

        if (!title || !description || !requirements || !salary || !location || !jobType || !experience || !position || !companyId) {
            return res.status(400).json({
                message: "All fields are required.",
                success: false
            });
        }

        // Check if job exists and belongs to the user
        const [job] = await executeQuery(JOB_QUERIES.GET_BY_ID, [jobId]);
        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }

        if (job.created_by !== userId) {
            return res.status(403).json({
                message: "Not authorized to update this job.",
                success: false
            });
        }

        // Convert requirements to array if it's a string
        const requirementsArray = Array.isArray(requirements) 
            ? requirements 
            : requirements.split(',').map(req => req.trim());
            
        // Update the job
        await executeQuery(JOB_QUERIES.UPDATE, [
            title,
            description,
            JSON.stringify(requirementsArray),
            Number(salary),
            experience,
            location,
            jobType,
            position,
            companyId,
            jobId
        ]);

        // Get the updated job
        const [updatedJob] = await executeQuery(JOB_QUERIES.GET_BY_ID, [jobId]);
        
        return res.status(200).json({
            message: "Job updated successfully.",
            job: {
                ...updatedJob,
                requirements: requirements.split(",")
            },
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}
