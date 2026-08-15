import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getConnections } from "../services/connectionService";

function Connections() {
    const [connections, setConnections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadConnections = async () => {
            try {
                const data = await getConnections();

                setConnections(data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load connections"
                );
            } finally {
                setLoading(false);
            }
        };

        loadConnections();
    }, []);

    if (loading) {
        return (
            <main className="page">
                <div className="status-message">
                    Loading connections...
                </div>
            </main>
        );
    }

    return (
        <main className="page">

            <div className="page-header">
                <h1>My Connections 👥</h1>

                <p>
                    Connect and chat with students
                    you've matched with.
                </p>
            </div>

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {!error && connections.length === 0 && (
                <div className="empty-state">

                    <div className="empty-icon">
                        👥
                    </div>

                    <h2>
                        No connections yet
                    </h2>

                    <p>
                        Find students and start
                        exchanging skills.
                    </p>

                    <br />

                    <Link
                        to="/find-students"
                        className="profile-btn"
                    >
                        Find Students 🔍
                    </Link>

                </div>
            )}

            {connections.length > 0 && (
                <div className="connection-grid">

                    {connections.map((connection) => {

                        const user = connection.user;

                        return (
                            <div
                                className="connection-card"
                                key={connection.connectionId}
                            >

                                <div className="connection-top">

                                    <div className="large-avatar connection-avatar">
                                        {user.name
                                            ?.charAt(0)
                                            .toUpperCase()}
                                    </div>

                                    <div>
                                        <h2>
                                            {user.name}
                                        </h2>

                                        <p className="connection-info">
                                            {user.department ||
                                                "Student"}
                                            {" • "}
                                            Year{" "}
                                            {user.year ||
                                                "N/A"}
                                        </p>
                                    </div>

                                </div>

                                <div className="connection-skill">

                                    <span>
                                        Connected through
                                    </span>

                                    <strong>
                                        {connection.skill}
                                    </strong>

                                </div>

                                <div className="connection-actions">

                                    <Link
                                        to={`/chat/${user._id}`}
                                        className="chat-btn"
                                    >
                                        💬 Message
                                    </Link>

                                    <Link
                                        to={`/students/${user._id}`}
                                        className="view-btn"
                                    >
                                        View Profile
                                    </Link>

                                </div>

                            </div>
                        );
                    })}

                </div>
            )}

        </main>
    );
}

export default Connections;