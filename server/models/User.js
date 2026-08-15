const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: true
        },

        department: {
            type: String,
            default: ""
        },

        year: {
            type: Number,
            default: null
        },

        bio: {
            type: String,
            default: ""
        },

        profileImage: {
            type: String,
            default: ""
        },

        skillsToTeach: [
            {
                type: String
            }
        ],

        skillsToLearn: [
            {
                type: String
            }
        ],

        rating: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("User", userSchema);