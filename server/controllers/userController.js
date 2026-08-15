const User = require("../models/User");

// Get current user's profile
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.userId)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// Update current user's profile
const updateProfile = async (req, res) => {
    try {
        const {
            name,
            department,
            year,
            bio,
            skillsToTeach,
            skillsToLearn
        } = req.body;

        const user = await User.findById(req.userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        user.name = name ?? user.name;
        user.department = department ?? user.department;
        user.year = year ?? user.year;
        user.bio = bio ?? user.bio;
        user.skillsToTeach =
            skillsToTeach ?? user.skillsToTeach;
        user.skillsToLearn =
            skillsToLearn ?? user.skillsToLearn;

        const updatedUser = await user.save();

        res.json({
            message: "Profile updated successfully",
            user: {
                id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                department: updatedUser.department,
                year: updatedUser.year,
                bio: updatedUser.bio,
                profileImage: updatedUser.profileImage,
                skillsToTeach: updatedUser.skillsToTeach,
                skillsToLearn: updatedUser.skillsToLearn,
                rating: updatedUser.rating
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


const findStudents = async (req, res) => {
    try {
        const { skill, search } = req.query;

        let filter = {
            _id: { $ne: req.userId }
        };

        if (skill) {
            filter.skillsToTeach = {
                $regex: skill,
                $options: "i"
            };
        }

        if (search) {
            filter.name = {
                $regex: search,
                $options: "i"
            };
        }

        const students = await User.find(filter)
            .select("-password")
            .limit(20);

        res.json(students);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to find students"
        });
    }
};

const getStudentById = async (req, res) => {
    try {
        const student = await User.findById(req.params.id)
            .select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(student);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to get student"
        });
    }
};

module.exports = {
    getProfile,
    updateProfile,
    findStudents,
    getStudentById
};