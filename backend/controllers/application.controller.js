import { executeQuery } from "../utils/db.js";
import { APPLICATION_QUERIES, JOB_QUERIES } from "../models/queries.js";

export const applyJob = async (req, res) => {
    try {
        const userId = req.id;
        const jobId = req.params.id;
        if (!jobId) {
            return res.status(400).json({
                message: "Job id is required.",
                success: false
            })
        };
        
        // check if the user has already applied for the job
        const existingApplications = await executeQuery(APPLICATION_QUERIES.CHECK_EXISTS, [jobId, userId]);

        if (existingApplications.length > 0) {
            return res.status(400).json({
                message: "You have already applied for this job",
                success: false
            });
        }

        // check if the job exists
        const jobs = await executeQuery(JOB_QUERIES.GET_BY_ID, [jobId]);
        if (!jobs || jobs.length === 0) {
            return res.status(404).json({
                message: "Job not found",
                success: false
            })
        }
        
        // create a new application
        await executeQuery(APPLICATION_QUERIES.CREATE, [jobId, userId]);

        return res.status(201).json({
            message:"Job applied successfully.",
            success:true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

export const getAppliedJobs = async (req,res) => {
    try {
        const userId = req.id;
        const applications = await executeQuery(APPLICATION_QUERIES.GET_BY_APPLICANT, [userId]);
        
        if(!applications || applications.length === 0){
            return res.status(404).json({
                message:"No Applications",
                success:false
            })
        };
        
        return res.status(200).json({
            application: applications,
            success:true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}

// admin dekhega kitna user ne apply kiya hai
export const getApplicants = async (req, res) => {
    try {
        const jobId = req.params.id;
        
        // Get job with applications
        const jobs = await executeQuery(JOB_QUERIES.GET_BY_ID, [jobId]);
        if(!jobs || jobs.length === 0){
            return res.status(404).json({
                message: 'Job not found.',
                success: false
            });
        }
        
        const job = jobs[0];
        
        // Get applications for this job with applicant details
        const applications = await executeQuery(APPLICATION_QUERIES.GET_BY_JOB, [jobId]);
        
        // Map the applications to match the frontend's expected structure
        job.applications = applications.map(app => ({
            id: app.id,
            status: app.status,
            createdAt: app.createdAt,
            applicant: {
                id: app.applicantId,
                fullname: app.fullname,
                email: app.email,
                phoneNumber: app.phoneNumber,
                resume: app.resume,
                resumeOriginalName: app.resumeOriginalName,
                profilePhoto: app.profilePhoto
            }
        }));
        
        return res.status(200).json({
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

export const updateStatus = async (req,res) => {
    try {
        const {status} = req.body;
        const applicationId = req.params.id;
        if(!status){
            return res.status(400).json({
                message:'status is required',
                success:false
            })
        };

        // find the application by application id
        const applications = await executeQuery(APPLICATION_QUERIES.GET_BY_ID, [applicationId]);
        if(!applications || applications.length === 0){
            return res.status(404).json({
                message:"Application not found.",
                success:false
            })
        };

        // update the status
        await executeQuery(APPLICATION_QUERIES.UPDATE_STATUS, [status.toLowerCase(), applicationId]);

        return res.status(200).json({
            message:"Status updated successfully.",
            success:true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}