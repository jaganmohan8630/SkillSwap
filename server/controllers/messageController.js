const Message = require("../models/Message");

const getMessages = async (req, res) => {
    try {
        const { userId } = req.params;

        const messages = await Message.find({
            $or: [
                {
                    sender: req.userId,
                    receiver: userId
                },
                {
                    sender: userId,
                    receiver: req.userId
                }
            ]
        })
            .sort({ createdAt: 1 });

        res.json(messages);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to get messages"
        });
    }
};

module.exports = {
    getMessages
};