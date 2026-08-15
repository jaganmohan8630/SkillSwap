import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { io } from "socket.io-client";
import axios from "axios";

import { getStudentById } from "../services/userService";

const socket = io(
    import.meta.env.VITE_API_URL
);

function Chat() {
    const { userId } = useParams();

    const currentUser = JSON.parse(
        localStorage.getItem("user")
    );

    const [chatUser, setChatUser] = useState(null);
    const [isOnline, setIsOnline] = useState(false);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    // Get the user we are chatting with
    useEffect(() => {
        const loadChatUser = async () => {
            try {
                const data = await getStudentById(userId);

                setChatUser(data);
            } catch (error) {
                console.error(
                    "Failed to load chat user:",
                    error
                );
            }
        };

        loadChatUser();
    }, [userId]);

    // Load old messages
    useEffect(() => {
        const loadMessages = async () => {
            try {
                const token =
                    localStorage.getItem("token");

                const response = await axios.get(
                    `${import.meta.env.VITE_API_URL}/api/messages/${userId}`,
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

                const formattedMessages =
                    response.data.map((msg) => ({
                        _id: msg._id,
                        senderId: msg.sender,
                        receiverId: msg.receiver,
                        message: msg.message,
                        createdAt: msg.createdAt
                    }));

                setMessages(formattedMessages);

            } catch (error) {
                console.error(
                    "Failed to load messages:",
                    error
                );
            } finally {
                setLoading(false);
            }
        };

        loadMessages();
    }, [userId]);

    // Socket connection
    useEffect(() => {
        if (!currentUser) return;

        // Join current user's room
        socket.emit(
            "join_room",
            currentUser.id
        );

        // Tell server current user is online
        socket.emit(
            "user_online",
            currentUser.id
        );

        // Check whether the person we are chatting with is online
        socket.emit(
            "check_user_status",
            userId
        );

        // Receive messages
        const handleReceiveMessage = (data) => {
            setMessages((previous) => [
                ...previous,
                data
            ]);
        };

        // Receive online/offline status
        const handleUserStatus = (data) => {
            if (data.userId === userId) {
                setIsOnline(data.online);
            }
        };

        socket.on(
            "receive_message",
            handleReceiveMessage
        );

        socket.on(
            "user_status",
            handleUserStatus
        );

        return () => {
            socket.off(
                "receive_message",
                handleReceiveMessage
            );

            socket.off(
                "user_status",
                handleUserStatus
            );
        };
    }, [currentUser, userId]);

    const sendMessage = () => {
        if (!message.trim()) {
            return;
        }

        const messageData = {
            senderId: currentUser.id,
            receiverId: userId,
            message: message.trim()
        };

        socket.emit(
            "send_message",
            messageData
        );

        setMessages((previous) => [
            ...previous,
            messageData
        ]);

        setMessage("");
    };

    return (
        <main className="chat-page">

            <div className="chat-container">

                {/* Chat Header */}

                <div className="chat-header">

                    <Link
                        to="/connections"
                        className="back-chat"
                    >
                        ←
                    </Link>

                    <div className="chat-avatar">
                        {chatUser?.name
                            ?.charAt(0)
                            .toUpperCase() || "?"}
                    </div>

                    <div>
                        <h2>
                            {chatUser?.name || "Loading..."}
                        </h2>

                        <span
                            className={
                                isOnline
                                    ? "online-status"
                                    : "offline-status"
                            }
                        >
                            {isOnline
                                ? "🟢 Online"
                                : "⚫ Offline"}
                        </span>
                    </div>

                </div>

                {/* Messages */}

                <div className="messages-container">

                    {loading && (
                        <div className="chat-status">
                            Loading messages...
                        </div>
                    )}

                    {!loading &&
                        messages.length === 0 && (
                            <div className="chat-empty">

                                <div>
                                    💬
                                </div>

                                <h3>
                                    Start the conversation
                                </h3>

                                <p>
                                    Say hello and start
                                    exchanging skills.
                                </p>

                            </div>
                        )}

                    {messages.map(
                        (msg, index) => {

                            const isMine =
                                msg.senderId ===
                                currentUser.id;

                            return (
                                <div
                                    key={
                                        msg._id ||
                                        index
                                    }
                                    className={
                                        isMine
                                            ? "message-row mine"
                                            : "message-row theirs"
                                    }
                                >

                                    <div
                                        className={
                                            isMine
                                                ? "message-bubble mine-bubble"
                                                : "message-bubble"
                                        }
                                    >
                                        {msg.message}

                                        <span className="message-time">
                                            {msg.createdAt
                                                ? new Date(
                                                    msg.createdAt
                                                ).toLocaleTimeString(
                                                    [],
                                                    {
                                                        hour: "2-digit",
                                                        minute: "2-digit"
                                                    }
                                                )
                                                : ""}
                                        </span>
                                    </div>

                                </div>
                            );
                        }
                    )}

                </div>

                {/* Input */}

                <div className="chat-input">

                    <input
                        type="text"
                        placeholder={`Message ${chatUser?.name || ""}...`}
                        value={message}
                        onChange={(e) =>
                            setMessage(
                                e.target.value
                            )
                        }
                        onKeyDown={(e) => {
                            if (
                                e.key === "Enter"
                            ) {
                                sendMessage();
                            }
                        }}
                    />

                    <button
                        onClick={sendMessage}
                    >
                        Send
                    </button>

                </div>

            </div>

        </main>
    );
}

export default Chat;