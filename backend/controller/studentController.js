
import Student from "../model/Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

// GET ALL STUDENTS
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find().select("-password");

        logger.info("All students fetched successfully");

        res.status(200).json(students);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// ADD STUDENT
export const addStudent = async (req, res) => {
    try {
        const imageUrl = req.file
            ? `/uploads/${req.file.filename}`
            : "";

        const imagePublicId = "";

        const hashedPassword = req.body.password
            ? await bcrypt.hash(req.body.password, 10)
            : "";

        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            password: hashedPassword,
            imageUrl,
            imagePublicId
        });

        logger.info("Student added", {
            studentId: student._id
        });

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            student
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// GET SINGLE STUDENT
export const getStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id)
            .select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
};

// UPDATE STUDENT
export const updateStudent = async (req, res) => {
    try {
        const updateData = { ...req.body };

        // Hash password if a new password is provided
        if (updateData.password) {
            updateData.password = await bcrypt.hash(
                updateData.password,
                10
            );
        }

        // Prevent changing role through this general update route
        delete updateData.role;

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        logger.info("Student updated", {
            studentId: student._id
        });

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            student
        });

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
};

// DELETE STUDENT
export const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        logger.info("Student deleted", {
            studentId: student._id
        });

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
};

// REGISTER STUDENT
export const registerStudent = async (req, res) => {
    try {
        const { name, email, department, age, password } = req.body;

        if (!name || !email || !department || !age || !password) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            department,
            age,
            password: hashedPassword,
            role: "student"
        });

        logger.info("Student registered", {
            studentId: student._id
        });

        res.status(201).json({
            success: true,
            message: "Student registered successfully",
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                role: student.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// LOGIN STUDENT
export const loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const student = await Student.findOne({
            email
        }).select("+password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing in .env");
        }

        const token = jwt.sign(
            {
                id: student._id,
                name: student.name,
                role: student.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000
        });

        logger.info("Student logged in", {
            studentId: student._id
        });

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            role: student.role,
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                role: student.role
            }
        });

    } catch (error) {
        logger.error("Login error", {
            message: error.message
        });

        res.status(500).json({
            message: error.message || "Login failed"
        });
    }
};

// GET LOGGED-IN STUDENT PROFILE
export const getProfile = async (req, res) => {
    try {
        const student = await Student.findById(
            req.user.id
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
export const logoutStudent = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        res.status(200).json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};