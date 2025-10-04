import Application from '../models/application.model.js';

// ✅ Create a new job application
export const createApplication = async (req, res, next) => {
    try {
        const { jobTitle, jobId, name, email, phone } = req.body;

        if (!name || !email || !phone || !req.file) {
            return res.status(400).json({ message: "All fields, including resume, are required." });
        }

        const newApplication = await Application.create({
            jobTitle,
            jobId,
            name,
            email,
            phone,
            resumePath: req.file.path // Save the path of the uploaded resume
        });

        res.status(201).json({
            success: true,
            message: "Application submitted successfully!",
            data: newApplication
        });

    } catch (error) {
        next(error);
    }
};

// ✅ Get all applications (for Admin)
export const getAllApplications = async (req, res, next) => {
    try {
        const applications = await Application.find().sort({ createdAt: -1 });
        res.json({ success: true, data: applications });
    } catch (error) {
        next(error);
    }
};