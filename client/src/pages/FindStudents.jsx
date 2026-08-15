import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import { findStudents } from "../services/userService";

function FindStudents() {
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = async () => {
        try {
            setLoading(true);

            const data = await findStudents();

            setStudents(data);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load students"
            );
        } finally {
            setLoading(false);
        }
    };

    const filteredStudents = students.filter((student) => {
        const searchText = search.toLowerCase();

        const nameMatch = student.name
            ?.toLowerCase()
            .includes(searchText);

        const teachMatch = student.skillsToTeach?.some((skill) =>
            skill.toLowerCase().includes(searchText)
        );

        const learnMatch = student.skillsToLearn?.some((skill) =>
            skill.toLowerCase().includes(searchText)
        );

        return nameMatch || teachMatch || learnMatch;
    });

    return (
        <main className="find-page">

            {/* Header */}

            <section className="find-hero">

                <div>

                    <span className="page-badge">
                        🔍 Skill Discovery
                    </span>

                    <h1>
                        Find Your Skill Partner
                    </h1>

                    <p>
                        Discover students who can teach
                        what you want to learn.
                    </p>

                </div>

            </section>


            {/* Search */}

            <section className="student-search">

                <div className="search-box">

                    <span>🔍</span>

                    <input
                        type="text"
                        placeholder="Search by name or skill..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

            </section>


            {/* Results */}

            <section>

                <div className="results-header">

                    <div>
                        <h2>
                            Students
                        </h2>

                        <p>
                            {filteredStudents.length}{" "}
                            student
                            {filteredStudents.length !== 1
                                ? "s"
                                : ""}{" "}
                            found
                        </p>
                    </div>

                </div>


                {/* Loading */}

                {loading && (
                    <div className="status-message">
                        Finding students...
                    </div>
                )}


                {/* Error */}

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}


                {/* Empty */}

                {!loading &&
                    !error &&
                    filteredStudents.length === 0 && (

                        <div className="empty-state">

                            <div>
                                🔎
                            </div>

                            <h3>
                                No students found
                            </h3>

                            <p>
                                Try searching for a
                                different skill or name.
                            </p>

                        </div>
                    )}


                {/* Students */}

                {!loading &&
                    !error &&
                    filteredStudents.length > 0 && (

                        <div className="students-grid">

                            {filteredStudents.map(
                                (student) => (

                                    <div
                                        className="student-card"
                                        key={student._id}
                                    >

                                        {/* Profile Header */}

                                        <div className="student-card-header">

                                            <div className="student-avatar">
                                                {student.name
                                                    ?.charAt(0)
                                                    .toUpperCase()}
                                            </div>

                                            <div>

                                                <h3>
                                                    {student.name}
                                                </h3>

                                                <p>
                                                    {student.department ||
                                                        "Student"}
                                                    {" • "}
                                                    Year{" "}
                                                    {student.year ||
                                                        "N/A"}
                                                </p>

                                            </div>

                                        </div>


                                        {/* Bio */}

                                        {student.bio && (
                                            <div className="student-bio">

                                                <span className="skills-label">
                                                    About
                                                </span>

                                                <p>
                                                    {student.bio}
                                                </p>

                                            </div>
                                        )}


                                        {/* Skills They Teach */}

                                        <div className="student-skills">

                                            <span className="skills-label">
                                                Can Teach
                                            </span>

                                            <div className="skill-list">

                                                {student.skillsToTeach?.length > 0 ? (

                                                    student.skillsToTeach
                                                        .slice(0, 5)
                                                        .map((skill) => (
                                                            <span
                                                                className="skill-tag"
                                                                key={skill}
                                                            >
                                                                {skill}
                                                            </span>
                                                        ))

                                                ) : (

                                                    <span className="no-skills">
                                                        No skills added
                                                    </span>

                                                )}

                                            </div>

                                        </div>


                                        {/* Skills They Want */}

                                        <div className="student-skills">

                                            <span className="skills-label">
                                                Wants to Learn
                                            </span>

                                            <div className="skill-list">

                                                {student.skillsToLearn?.length > 0 ? (

                                                    student.skillsToLearn
                                                        .slice(0, 5)
                                                        .map((skill) => (
                                                            <span
                                                                className="skill-tag learn-tag"
                                                                key={skill}
                                                            >
                                                                {skill}
                                                            </span>
                                                        ))

                                                ) : (

                                                    <span className="no-skills">
                                                        No skills added
                                                    </span>

                                                )}

                                            </div>

                                        </div>


                                        {/* View Profile */}

                                        <Link
                                            to={`/student/${student._id}`}
                                            className="student-view-btn"
                                        >
                                            View Profile →
                                        </Link>

                                    </div>

                                )
                            )}

                        </div>
                    )}

            </section>

        </main>
    );
}

export default FindStudents;