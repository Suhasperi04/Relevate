import { executeQuery } from "../utils/db.js";
import { COMPANY_QUERIES } from "../models/queries.js";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

export const registerCompany = async (req, res) => {
    try {
        const { companyName } = req.body;
        if (!companyName) {
            return res.status(400).json({
                message: "Company name is required.",
                success: false
            });
        }
        
        // Check if company already exists
        const existingCompany = await executeQuery(COMPANY_QUERIES.CHECK_NAME_EXISTS, [companyName]);
        if (existingCompany.length > 0) {
            return res.status(400).json({
                message: "You can't register same company.",
                success: false
            })
        };
        
        // Create new company
        const result = await executeQuery(COMPANY_QUERIES.CREATE, [
            companyName,
            null, // description
            null, // website
            null, // location
            null, // logo
            req.id // userId
        ]);

        const company = {
            id: result.insertId,
            name: companyName,
            userId: req.id
        };

        return res.status(201).json({
            message: "Company registered successfully.",
            company,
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

export const getCompany = async (req, res) => {
    try {
        const userId = req.id; // logged in user id
        const companies = await executeQuery(COMPANY_QUERIES.GET_BY_USER, [userId]);
        
        if (!companies || companies.length === 0) {
            return res.status(404).json({
                message: "Companies not found.",
                success: false
            })
        }
        return res.status(200).json({
            companies,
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

// get company by id
export const getCompanyById = async (req, res) => {
    try {
        const companyId = req.params.id;
        const companies = await executeQuery(COMPANY_QUERIES.GET_BY_ID, [companyId]);
        
        if (!companies || companies.length === 0) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            })
        }
        
        const company = companies[0];
        return res.status(200).json({
            company,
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

export const updateCompany = async (req, res) => {
    try {
        const { name, description, website, location } = req.body;
        const updateData = { name, description, website, location };

        if (req.file) {
            // Validate file type for company logo
            const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
            if (!allowedTypes.includes(req.file.mimetype)) {
                return res.status(400).json({
                    message: "Please upload a valid image file (JPEG, PNG, or GIF)",
                    success: false
                });
            }

            try {
                const fileUri = getDataUri(req.file);
                const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
                    folder: 'company-logos', // Organize files in a folder
                    transformation: [
                        { width: 300, height: 300, crop: 'fill' }, // Resize and crop
                        { quality: 'auto' } // Optimize quality
                    ]
                });
                updateData.logo = cloudResponse.secure_url;
            } catch (uploadError) {
                console.log('Cloudinary upload error:', uploadError);
                return res.status(500).json({
                    message: "Failed to upload company logo. Please try again.",
                    success: false
                });
            }
        }

        // Get current company
        const companies = await executeQuery(COMPANY_QUERIES.GET_BY_ID, [req.params.id]);
        if (!companies || companies.length === 0) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            })
        }

        // Update company
        await executeQuery(COMPANY_QUERIES.UPDATE, [
            updateData.name,
            updateData.description,
            updateData.website,
            updateData.location,
            updateData.logo,
            req.params.id
        ]);

        return res.status(200).json({
            message:"Company information updated.",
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