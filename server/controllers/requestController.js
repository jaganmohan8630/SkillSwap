const SkillRequest = require("../models/SkillRequest");
const User = require("../models/User");
const Connection = require("../models/Connection");
// Send request
const sendRequest = async (req, res) => {
    try {
        const sender = req.userId;

        const {
            receiver,
            skill,
            message
        } = req.body;


        // Validate fields

        if (!receiver || !skill) {
            return res.status(400).json({
                message: "Receiver and skill are required"
            });
        }


        // Prevent sending request to yourself

        if (sender === receiver) {
            return res.status(400).json({
                message:
                    "You cannot send a request to yourself"
            });
        }


        // Check receiver exists

        const receiverUser =
            await User.findById(receiver);

        if (!receiverUser) {
            return res.status(404).json({
                message: "Student not found"
            });
        }


        // =========================================
        // CHECK EXISTING CONNECTION
        // =========================================

        const existingConnection =
            await Connection.findOne({
                $or: [
                    {
                        user1: sender,
                        user2: receiver
                    },
                    {
                        user1: receiver,
                        user2: sender
                    }
                ]
            });

        if (existingConnection) {
            return res.status(400).json({
                message:
                    "You are already connected with this student"
            });
        }


        // =========================================
        // CHECK EXISTING REQUEST
        // =========================================

        const existingRequest =
            await SkillRequest.findOne({
                sender,
                receiver,
                skill,
                status: {
                    $in: [
                        "pending",
                        "accepted"
                    ]
                }
            });

        if (existingRequest) {

            if (existingRequest.status === "accepted") {
                return res.status(400).json({
                    message:
                        "You are already connected for this skill"
                });
            }

            return res.status(400).json({
                message:
                    "Request already sent"
            });
        }


        // =========================================
        // CREATE REQUEST
        // =========================================

        const request =
            await SkillRequest.create({
                sender,
                receiver,
                skill,
                message: message?.trim() || ""
            });


        res.status(201).json({
            message:
                "Skill request sent successfully",

            request
        });


    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
                "Failed to send request"
        });
    }
};

// Get received requests
const getReceivedRequests = async (req, res) => {
    try {
        const requests = await SkillRequest.find({
            receiver: req.userId
        })
            .populate("sender", "name email department year skillsToTeach")
            .sort({ createdAt: -1 });

        res.json(requests);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to get requests"
        });
    }
};


// Get sent requests
const getSentRequests = async (req, res) => {
    try {
        const requests = await SkillRequest.find({
            sender: req.userId
        })
            .populate("receiver", "name email department year skillsToTeach")
            .sort({ createdAt: -1 });

        res.json(requests);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to get requests"
        });
    }
};


// Accept / reject request
const updateRequestStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["accepted", "rejected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const request = await SkillRequest.findById(
            req.params.id
        );

        if (!request) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        if (request.receiver.toString() !== req.userId) {
            return res.status(403).json({
                message: "Not authorized"
            });
        }

        // Don't process an already completed request again
        if (request.status !== "pending") {
            return res.status(400).json({
                message:
                    `Request is already ${request.status}`
            });
        }

        request.status = status;

        await request.save();

        if (status === "accepted") {

            const existingConnection =
                await Connection.findOne({
                    $or: [
                        {
                            user1: request.sender,
                            user2: request.receiver
                        },
                        {
                            user1: request.receiver,
                            user2: request.sender
                        }
                    ]
                });

            if (!existingConnection) {
                await Connection.create({
                    user1: request.sender,
                    user2: request.receiver,
                    skill: request.skill
                });
            }
        }

        res.json({
            message: `Request ${status}`,
            request
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to update request"
        });
    }
};


module.exports = {
    sendRequest,
    getReceivedRequests,
    getSentRequests,
    updateRequestStatus
};