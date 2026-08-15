import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getStudentById } from "../services/userService";
import { sendRequest } from "../services/requestService";

function StudentDetails() {
    const { id } = useParams();

    const [student, setStudent] = useState(null);
    const [selectedSkill, setSelectedSkill] = useState("");
    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const loadStudent = async () => {
            try {
                const data = await getStudentById(id);

                setStudent(data);

                if (data.skillsToTeach?.length > 0) {
                    setSelectedSkill(data.skillsToTeach[0]);
                }
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load student"
                );
            } finally {
                setLoading(false);
            }
        };

        loadStudent();
    }, [id]);

    const handleSendRequest = async () => {
        if (!selectedSkill) {
            setError("Please select a skill.");
            return;
        }

        try {
            setSending(true);
            setError("");
            setSuccess("");

            const data = await sendRequest({
                receiver: student._id,
                skill: selectedSkill,
                message
            });

            setSuccess(data.message);
            setMessage("");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to send request"
            );
        } finally {
            setSending(false);
        }
    };

    if (loading) {
        return (
            <main className="student-details-page">
                <div className="status-message">
                    Loading profile...
                </div>
            </main>
        );
    }

    if (!student) {
        return (
            <main className="student-details-page">
                <div className="error-message">
                    {error || "Student not found"}
                </div>
            </main>
        );
    }

    return (
        <main className="student-details-page">

            {/* Back */}

            <Link
                to="/find-students"
                className="details-back-link"
            >
                ← Back to Students
            </Link>


            <div className="student-profile-layout">

                {/* =================================
                    LEFT - PROFILE
                ================================= */}

                <section className="student-profile-card">

                    {/* Header */}

                    <div className="details-profile-header">

                        <div className="details-avatar">
                            {student.name
                                ?.charAt(0)
                                .toUpperCase()}
                        </div>

                        <div>

                            <h1>
                                {student.name}
                            </h1>

                            <p>
                                {student.department ||
                                    "Student"}
                                {" • "}
                                Year {student.year || "N/A"}
                            </p>

                            <span className="online-status">
                                <span className="status-dot"></span>
                                Available for skill exchange
                            </span>

                        </div>

                    </div>


                    {/* Rating */}

                    <div className="details-rating">
                        ⭐ {student.rating || 0}
                    </div>


                    {/* About */}

                    <div className="details-section">

                        <h3>
                            About
                        </h3>

                        <p className="details-bio">
                            {student.bio ||
                                "This student hasn't added a bio yet."}
                        </p>

                    </div>


                    {/* Skills to Teach */}

                    <div className="details-section">

                        <h3>
                            Skills They Teach
                        </h3>

                        <div className="details-skills">

                            {student.skillsToTeach?.length > 0 ? (

                                student.skillsToTeach.map(
                                    (skill) => (
                                        <span
                                            className="details-skill-tag"
                                            key={skill}
                                        >
                                            {skill}
                                        </span>
                                    )
                                )

                            ) : (

                                <span className="details-empty">
                                    No skills added
                                </span>

                            )}

                        </div>

                    </div>


                    {/* Skills to Learn */}

                    <div className="details-section">

                        <h3>
                            Skills They Want to Learn
                        </h3>

                        <div className="details-skills">

                            {student.skillsToLearn?.length > 0 ? (

                                student.skillsToLearn.map(
                                    (skill) => (
                                        <span
                                            className="details-skill-tag learn"
                                            key={skill}
                                        >
                                            {skill}
                                        </span>
                                    )
                                )

                            ) : (

                                <span className="details-empty">
                                    No skills added
                                </span>

                            )}

                        </div>

                    </div>

                </section>


                {/* =================================
                    RIGHT - REQUEST
                ================================= */}

                <section className="skill-request-card">

                    <div className="request-icon">
                        🤝
                    </div>

                    <h2>
                        Learn From {student.name}
                    </h2>

                    <p className="request-description">
                        Send a skill exchange request
                        and start learning together.
                    </p>


                    {/* Skill */}

                    <div className="request-field">

                        <label>
                            Skill you want to learn
                        </label>

                        <select
                            value={selectedSkill}
                            onChange={(e) =>
                                setSelectedSkill(
                                    e.target.value
                                )
                            }
                        >

                            {student.skillsToTeach?.map(
                                (skill) => (
                                    <option
                                        key={skill}
                                        value={skill}
                                    >
                                        {skill}
                                    </option>
                                )
                            )}

                        </select>

                    </div>


                    {/* Message */}

                    <div className="request-field">

                        <label>
                            Message
                        </label>

                        <textarea
                            placeholder="Introduce yourself and tell them what you want to learn..."
                            value={message}
                            onChange={(e) =>
                                setMessage(e.target.value)
                            }
                        />

                    </div>


                    {/* Error */}

                    {error && (
                        <div className="request-error">
                            {error}
                        </div>
                    )}


                    {/* Success */}

                    {success && (
                        <div className="request-success">
                            ✓ {success}
                        </div>
                    )}


                    {/* Button */}

                    <button
                        className="send-request-btn"
                        onClick={handleSendRequest}
                        disabled={sending}
                    >
                        {sending
                            ? "Sending..."
                            : "Send Skill Request 🤝"}
                    </button>

                </section>

            </div>

        </main>
    );
}

export default StudentDetails;