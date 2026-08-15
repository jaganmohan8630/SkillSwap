const Message = require("./models/Message");

const express = require("express");
const cors = require("cors");
const http = require("http");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const requestRoutes = require("./routes/requestRoutes");
const connectionRoutes = require("./routes/connectionRoutes");
const messageRoutes = require("./routes/messageRoutes");

const app = express();

const server = http.createServer(app);

// Middleware
app.use(
    cors({
        origin: process.env.CLIENT_URL
    })
);
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/connections", connectionRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "SkillSwap API is running"
    });
});
app.use(
    "/api/messages",
    messageRoutes
);

// Socket.IO
const { Server } = require("socket.io");
const onlineUsers = new Map();

const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL,
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    // User joins their personal room
    socket.on("join_room", (userId) => {

        socket.join(userId);

        console.log(
            `User ${userId} joined room`
        );
    });


    // User comes online
    socket.on("user_online", (userId) => {

        if (!userId) return;

        onlineUsers.set(
            userId,
            socket.id
        );

        console.log(
            `User ${userId} is online`
        );

        // Tell all connected users
        io.emit("user_status", {
            userId: userId,
            online: true
        });
    });


    // Check whether another user is online
    socket.on(
        "check_user_status",
        (userId) => {

            socket.emit("user_status", {
                userId: userId,
                online: onlineUsers.has(userId)
            });

        }
    );


    // Send message
    socket.on(
        "send_message",
        async (data) => {

            try {

                const {
                    senderId,
                    receiverId,
                    message
                } = data;

                if (
                    !senderId ||
                    !receiverId ||
                    !message
                ) {
                    return;
                }

                // Save message
                // to MongoDB
                const newMessage =
                    await Message.create({
                        sender: senderId,
                        receiver: receiverId,
                        message: message.trim()
                    });

                const messageData = {
                    _id: newMessage._id,
                    senderId:
                        newMessage.sender.toString(),
                    receiverId:
                        newMessage.receiver.toString(),
                    message:
                        newMessage.message,
                    createdAt:
                        newMessage.createdAt
                };

                // Send message
                // to receiver
                io.to(receiverId).emit(
                    "receive_message",
                    messageData
                );

            } catch (error) {

                console.error(
                    "Socket message error:",
                    error
                );

            }

        }
    );


    // User disconnects
    socket.on(
        "disconnect",
        () => {

            let disconnectedUserId = null;

            for (
                const [userId, socketId]
                of onlineUsers.entries()
            ) {

                if (
                    socketId === socket.id
                ) {

                    disconnectedUserId =
                        userId;

                    break;
                }
            }

            if (disconnectedUserId) {

                onlineUsers.delete(
                    disconnectedUserId
                );

                console.log(
                    `User ${disconnectedUserId} is offline`
                );

                io.emit("user_status", {
                    userId:
                        disconnectedUserId,
                    online: false
                });
            }

            console.log(
                "User disconnected:",
                socket.id
            );
        }
    );

});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        server.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error(
            "Failed to start server:",
            error
        );

        process.exit(1);
    }
};

startServer();
