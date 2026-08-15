import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import { getProfile } from "../services/userService";

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadProfile = async () => {
            try {
                const data = await getProfile();

                setUser(data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load profile"
                );
            } finally {
                setLoading(false);
            }
        };

        loadProfile();
    }, []);

    if (loading) {
        return (
            <main className="page">
                <div className="status-message">
                    Loading profile...
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="page">
                <div className="error-message">
                    {error}
                </div>
            </main>
        );
    }

    return (
        <main className="page">

            <div className="page-header">
                <h1>My Profile 👤</h1>

                <p>
                    Manage your SkillSwap profile
                    and skills.
                </p>
            </div>

            <div className="my-profile-card">

                <div className="my-profile-header">

                    <div className="profile-avatar">
                        {user?.name
                            ?.charAt(0)
                            .toUpperCase()}
                    </div>

                    <div>
                        <h2>{user?.name}</h2>

                        <p>
                            {user?.department ||
                                "Student"}
                            {" • "}
                            Year{" "}
                            {user?.year || "N/A"}
                        </p>

                        <div className="profile-rating">
                            ⭐ {user?.rating || 0}
                        </div>
                    </div>

                </div>

                <div className="profile-divider" />

                <div className="profile-section">

                    <h3>About</h3>

                    <p>
                        {user?.bio ||
                            "You haven't added a bio yet."}
                    </p>

                </div>

                <div className="profile-section">

                    <h3>Skills I Teach</h3>

                    {user?.skillsToTeach?.length > 0 ? (
                        <div className="skill-list">

                            {user.skillsToTeach.map(
                                (skill) => (
                                    <span
                                        className="skill-tag"
                                        key={skill}
                                    >
                                        {skill}
                                    </span>
                                )
                            )}

                        </div>
                    ) : (
                        <p>
                            No teaching skills added yet.
                        </p>
                    )}

                </div>

                <div className="profile-section">

                    <h3>Skills I Want to Learn</h3>

                    {user?.skillsToLearn?.length > 0 ? (
                        <div className="skill-list">

                            {user.skillsToLearn.map(
                                (skill) => (
                                    <span
                                        className="skill-tag"
                                        key={skill}
                                    >
                                        {skill}
                                    </span>
                                )
                            )}

                        </div>
                    ) : (
                        <p>
                            No learning skills added yet.
                        </p>
                    )}

                </div>

                <div className="profile-divider" />

                <Link
                    to="/edit-profile"
                    className="edit-profile-btn"
                >
                    ✏️ Edit Profile
                </Link>

            </div>

        </main>
    );
}

export default Profile;