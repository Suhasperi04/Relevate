import { executeQuery } from "../utils/db.js";
import { USER_QUERIES } from "../models/queries.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

export const register = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, password, role } = req.body;
         
        if (!fullname || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        };
        
        let profilePhotoUrl = "";
        const file = req.file;
        
        // Only upload to Cloudinary if a file is provided
        if (file) {
            // Validate file type for profile photo
            const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
            if (!allowedTypes.includes(file.mimetype)) {
                return res.status(400).json({
                    message: "Please upload a valid image file (JPEG, PNG, or GIF)",
                    success: false
                });
            }

            try {
                const fileUri = getDataUri(file);
                const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
                    folder: 'profile-photos', // Organize files in a folder
                    transformation: [
                        { width: 400, height: 400, crop: 'fill' }, // Resize and crop
                        { quality: 'auto' } // Optimize quality
                    ]
                });
                profilePhotoUrl = cloudResponse.secure_url;
            } catch (uploadError) {
                console.log('Cloudinary upload error:', uploadError);
                return res.status(500).json({
                    message: "Failed to upload profile photo. Please try again.",
                    success: false
                });
            }
        }

        // Check if user already exists
        const existingUser = await executeQuery(USER_QUERIES.FIND_BY_EMAIL, [email]);
        if (existingUser.length > 0) {
            return res.status(400).json({
                message: 'User already exist with this email.',
                success: false,
            })
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        await executeQuery(USER_QUERIES.CREATE, [
            fullname,
            email,
            phoneNumber,
            hashedPassword,
            role,
            null, // bio
            null, // skills
            null, // resume
            null, // resumeOriginalName
            profilePhotoUrl
        ]);

        return res.status(201).json({
            message: "Account created successfully.",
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

export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        
        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        };
        
        // Find user by email
        const users = await executeQuery(USER_QUERIES.FIND_BY_EMAIL, [email]);
        if (users.length === 0) {
            return res.status(400).json({
                message: "Incorrect email or password.",
                success: false,
            })
        }
        
        const user = users[0];
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Incorrect email or password.",
                success: false,
            })
        };
        
        // check role is correct or not
        if (role !== user.role) {
            return res.status(400).json({
                message: "Account doesn't exist with current role.",
                success: false
            })
        };

        const tokenData = {
            userId: user.id
        }
        const token = await jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });

        const userResponse = {
            id: user.id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            bio: user.bio,
            skills: user.skills,
            resume: user.resume,
            resumeOriginalName: user.resumeOriginalName,
            profilePhoto: user.profilePhoto
        }

        return res.status(200).cookie("token", token, { maxAge: 1 * 24 * 60 * 60 * 1000, httpsOnly: true, sameSite: 'strict' }).json({
            message: `Welcome back ${userResponse.fullname}`,
            user: userResponse,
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

export const logout = async (req, res) => {
    try {
        return res.status(200).cookie("token", "", { maxAge: 0 }).json({
            message: "Logged out successfully.",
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

export const updateProfile = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, bio, skills } = req.body;
        
        const file = req.file;
        let cloudResponse = null;

        // Only upload to Cloudinary if a file is provided
        if (file) {
            // Validate file type for resume
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!allowedTypes.includes(file.mimetype)) {
                return res.status(400).json({
                    message: "Please upload a valid resume file (PDF, DOC, or DOCX)",
                    success: false
                });
            }

            try {
                const fileUri = getDataUri(file);
                cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
                    folder: 'resumes', // Organize files in a folder
                    resource_type: 'raw', // Treat as raw file for better compatibility
                    format: 'pdf' // Force PDF format for consistency
                });
            } catch (uploadError) {
                console.log('Cloudinary upload error:', uploadError);
                return res.status(500).json({
                    message: "Failed to upload resume. Please try again.",
                    success: false
                });
            }
        }

        let skillsArray;
        if(skills){
            skillsArray = JSON.stringify(skills.split(","));
        }
        
        const userId = req.id; // middleware authentication
        
        // Get current user
        const users = await executeQuery(USER_QUERIES.FIND_BY_ID, [userId]);
        if (users.length === 0) {
            return res.status(400).json({
                message: "User not found.",
                success: false
            })
        }
        
        const currentUser = users[0];
        
        // Prepare update data
        const updateData = {
            fullname: fullname || currentUser.fullname,
            email: email || currentUser.email,
            phoneNumber: phoneNumber || currentUser.phoneNumber,
            bio: bio || currentUser.bio,
            skills: skillsArray || currentUser.skills,
            resume: cloudResponse ? cloudResponse.secure_url : currentUser.resume,
            resumeOriginalName: cloudResponse ? file.originalname : currentUser.resumeOriginalName
        };

        // Update user
        await executeQuery(USER_QUERIES.UPDATE, [
            updateData.fullname,
            updateData.email,
            updateData.phoneNumber,
            updateData.bio,
            updateData.skills,
            updateData.resume,
            updateData.resumeOriginalName,
            userId
        ]);

        const userResponse = {
            id: userId,
            fullname: updateData.fullname,
            email: updateData.email,
            phoneNumber: updateData.phoneNumber,
            role: currentUser.role,
            bio: updateData.bio,
            skills: updateData.skills,
            resume: updateData.resume,
            resumeOriginalName: updateData.resumeOriginalName,
            profilePhoto: currentUser.profilePhoto
        }

        return res.status(200).json({
            message:"Profile updated successfully.",
            user: userResponse,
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