const Connection = require("../models/Connection");

const getConnections = async (req, res) => {
    try {
        const connections = await Connection.find({
            $or: [
                { user1: req.userId },
                { user2: req.userId }
            ]
        })
            .populate("user1", "name email department year")
            .populate("user2", "name email department year")
            .sort({ createdAt: -1 });

        const result = connections.map((connection) => {
            const otherUser =
                connection.user1._id.toString() === req.userId
                    ? connection.user2
                    : connection.user1;

            return {
                connectionId: connection._id,
                skill: connection.skill,
                user: otherUser
            };
        });

        res.json(result);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to get connections"
        });
    }
};

module.exports = {
    getConnections
};