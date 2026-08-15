import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getReceivedRequests,
    getSentRequests,
    updateRequestStatus
} from "../services/requestService";

function Requests() {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [sentRequests, setSentRequests] = useState([]);

    const loadRequests = async () => {
        try {
            setError("");

            const [received, sent] = await Promise.all([
                getReceivedRequests(),
                getSentRequests()
            ]);

            setRequests(received);
            setSentRequests(sent);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load requests"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadRequests();
    }, []);

    const handleStatus = async (id, status) => {
        try {
            setError("");

            await updateRequestStatus(id, status);

            await loadRequests();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update request"
            );
        }
    };

    if (loading) {
        return (
            <main className="requests-page">
                <div className="status-message">
                    Loading requests...
                </div>
            </main>
        );
    }

    const pending = requests.filter(
        (request) => request.status === "pending"
    );

    const accepted = requests.filter(
        (request) => request.status === "accepted"
    );

    const rejected = requests.filter(
        (request) => request.status === "rejected"
    );

    return (
        <main className="requests-page">

            {/* Header */}

            <section className="requests-hero">

                <div>

                    <span className="requests-badge">
                        🤝 Skill Exchange
                    </span>

                    <h1>
                        Skill Requests
                    </h1>

                    <p>
                        Manage students who want to
                        learn from you.
                    </p>

                </div>

                <div className="requests-hero-icon">
                    🤝
                </div>

            </section>


            {/* Error */}

            {error && (
                <div className="request-page-error">
                    {error}
                </div>
            )}


            {/* =================================
                PENDING
            ================================= */}

            <section className="requests-section">

                <div className="requests-section-header">

                    <div>
                        <h2>
                            Pending Requests
                        </h2>

                        <p>
                            Students waiting for your response
                        </p>
                    </div>

                    <span className="requests-count">
                        {pending.length}
                    </span>

                </div>


                {pending.length === 0 ? (

                    <div className="requests-empty">

                        <div className="empty-icon">
                            ✓
                        </div>

                        <h3>
                            No pending requests
                        </h3>

                        <p>
                            New skill exchange requests
                            will appear here.
                        </p>

                    </div>

                ) : (

                    <div className="requests-grid">

                        {pending.map((request) => (

                            <div
                                className="skill-request-item"
                                key={request._id}
                            >

                                {/* User */}

                                <div className="request-user-info">

                                    <div className="request-avatar">

                                        {request.sender?.name
                                            ?.charAt(0)
                                            .toUpperCase()}

                                    </div>

                                    <div>

                                        <h3>
                                            {request.sender?.name ||
                                                "Student"}
                                        </h3>

                                        <p>
                                            {request.sender?.department ||
                                                "Student"}
                                        </p>

                                    </div>

                                </div>


                                {/* Skill */}

                                <div className="request-learning">

                                    <span>
                                        Wants to learn
                                    </span>

                                    <strong>
                                        {request.skill}
                                    </strong>

                                </div>


                                {/* Message */}

                                {request.message && (

                                    <div className="request-message-box">

                                        <span>
                                            Message
                                        </span>

                                        <p>
                                            "{request.message}"
                                        </p>

                                    </div>

                                )}


                                {/* Actions */}

                                <div className="request-actions">

                                    <button
                                        className="accept-request-btn"
                                        onClick={() =>
                                            handleStatus(
                                                request._id,
                                                "accepted"
                                            )
                                        }
                                    >
                                        ✓ Accept
                                    </button>

                                    <button
                                        className="reject-request-btn"
                                        onClick={() =>
                                            handleStatus(
                                                request._id,
                                                "rejected"
                                            )
                                        }
                                    >
                                        Reject
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

                </section>

                <section className="requests-section">

                    <div className="requests-section-header">

                        <div>
                            <h2>
                                Sent Requests
                            </h2>

                            <p>
                                Requests you have sent to other students
                            </p>
                        </div>

                        <span className="requests-count">
                            {sentRequests.length}
                        </span>

                    </div>


                    {sentRequests.length === 0 ? (

                        <div className="requests-simple-empty">
                            You haven't sent any requests yet.
                        </div>

                    ) : (

                        <div className="requests-grid">

                            {sentRequests.map((request) => (

                                <div
                                    className="skill-request-item"
                                    key={request._id}
                                >

                                    <div className="request-user-info">

                                        <div className="request-avatar">
                                            {request.receiver?.name
                                                ?.charAt(0)
                                                .toUpperCase()}
                                        </div>

                                        <div>

                                            <h3>
                                                {request.receiver?.name ||
                                                    "Student"}
                                            </h3>

                                            <p>
                                                {request.receiver?.department ||
                                                    "Student"}
                                            </p>

                                        </div>

                                    </div>


                                    <div className="request-learning">

                                        <span>
                                            You want to learn
                                        </span>

                                        <strong>
                                            {request.skill}
                                        </strong>

                                    </div>


                                    {request.message && (
                                        <div className="request-message-box">

                                            <span>
                                                Your Message
                                            </span>

                                            <p>
                                                "{request.message}"
                                            </p>

                                        </div>
                                    )}


                                    <div className="sent-status">

                                        {request.status === "pending" && (
                                            <span className="status-pending">
                                                🟡 Pending
                                            </span>
                                        )}

                                        {request.status === "accepted" && (
                                            <span className="status-accepted">
                                                🟢 Accepted
                                            </span>
                                        )}

                                        {request.status === "rejected" && (
                                            <span className="status-rejected">
                                                🔴 Rejected
                                            </span>
                                        )}

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

            </section>

            {/* =================================
                ACCEPTED
            ================================= */}

            <section className="requests-section">

                <div className="requests-section-header">

                    <div>
                        <h2>
                            Accepted
                        </h2>

                        <p>
                            Your active skill connections
                        </p>
                    </div>

                    <span className="requests-count accepted-count">
                        {accepted.length}
                    </span>

                </div>


                {accepted.length === 0 ? (

                    <div className="requests-simple-empty">
                        No accepted requests yet.
                    </div>

                ) : (

                    <div className="requests-grid">

                        {accepted.map((request) => (

                            <div
                                className="skill-request-item accepted-request"
                                key={request._id}
                            >

                                <div className="request-user-info">

                                    <div className="request-avatar">

                                        {request.sender?.name
                                            ?.charAt(0)
                                            .toUpperCase()}

                                    </div>

                                    <div>

                                        <h3>
                                            {request.sender?.name ||
                                                "Student"}
                                        </h3>

                                        <p>
                                            Wants to learn{" "}
                                            <strong>
                                                {request.skill}
                                            </strong>
                                        </p>

                                    </div>

                                </div>


                                <div className="connected-status">
                                    ✓ Connected
                                </div>


                                <Link
                                    className="start-chat-btn"
                                    to={`/chat/${request.sender?._id}`}
                                >
                                    💬 Start Chat
                                </Link>

                            </div>

                        ))}

                    </div>

                )}

            </section>


            {/* =================================
                REJECTED
            ================================= */}

            {rejected.length > 0 && (

                <section className="requests-section">

                    <div className="requests-section-header">

                        <div>
                            <h2>
                                Rejected
                            </h2>

                            <p>
                                Previous requests
                            </p>
                        </div>

                        <span className="requests-count rejected-count">
                            {rejected.length}
                        </span>

                    </div>


                    <div className="requests-grid">

                        {rejected.map((request) => (

                            <div
                                className="skill-request-item rejected-request"
                                key={request._id}
                            >

                                <div className="request-user-info">

                                    <div className="request-avatar">

                                        {request.sender?.name
                                            ?.charAt(0)
                                            .toUpperCase()}

                                    </div>

                                    <div>

                                        <h3>
                                            {request.sender?.name ||
                                                "Student"}
                                        </h3>

                                        <p>
                                            {request.skill}
                                        </p>

                                    </div>

                                </div>


                                <div className="rejected-status">
                                    Request rejected
                                </div>

                            </div>

                        ))}

                    </div>

                </section>

            )}

        </main>
    );
}

export default Requests;