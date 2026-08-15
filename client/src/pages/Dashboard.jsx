import { Link } from "react-router-dom";

function Dashboard() {
    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const userName = user?.name || "Student";

    return (
        <main className="dashboard-page">

            {/* Hero Section */}

            <section className="dashboard-hero">

                <div className="hero-text">

                    <span className="welcome-badge">
                        🎓 Student Dashboard
                    </span>

                    <h1>
                        Welcome back,{" "}
                        <span>{userName}</span> 👋
                    </h1>

                    <p>
                        Learn something new, share what
                        you know, and connect with students
                        who share your interests.
                    </p>

                </div>

                <div className="hero-decoration">
                    🔄
                </div>

            </section>


            {/* Quick Stats */}

            <section className="dashboard-stats">

                <div className="stat-card">

                    <div className="stat-icon">
                        🔍
                    </div>

                    <div>
                        <span>Discover</span>
                        <strong>Students</strong>
                    </div>

                </div>

                <div className="stat-card">

                    <div className="stat-icon">
                        🤝
                    </div>

                    <div>
                        <span>Exchange</span>
                        <strong>Skills</strong>
                    </div>

                </div>

                <div className="stat-card">

                    <div className="stat-icon">
                        💬
                    </div>

                    <div>
                        <span>Connect</span>
                        <strong>Chat</strong>
                    </div>

                </div>

                <div className="stat-card">

                    <div className="stat-icon">
                        🟢
                    </div>

                    <div>
                        <span>Real-time</span>
                        <strong>Online</strong>
                    </div>

                </div>

            </section>


            {/* Main Actions */}

            <section className="dashboard-section">

                <div className="dashboard-section-title">

                    <div>
                        <h2>
                            What would you like to do?
                        </h2>

                        <p>
                            Explore SkillSwap and start
                            exchanging knowledge.
                        </p>
                    </div>

                </div>


                <div className="dashboard-grid">

                    {/* Find Students */}

                    <Link
                        to="/find-students"
                        className="dashboard-card"
                    >

                        <div className="dashboard-card-top">

                            <div className="dashboard-card-icon">
                                🔍
                            </div>

                            <span className="arrow">
                                →
                            </span>

                        </div>

                        <h3>
                            Find Students
                        </h3>

                        <p>
                            Discover students who can
                            teach the skills you want
                            to learn.
                        </p>

                        <span className="card-link">
                            Explore students →
                        </span>

                    </Link>


                    {/* Requests */}

                    <Link
                        to="/requests"
                        className="dashboard-card"
                    >

                        <div className="dashboard-card-top">

                            <div className="dashboard-card-icon">
                                🤝
                            </div>

                            <span className="arrow">
                                →
                            </span>

                        </div>

                        <h3>
                            Skill Requests
                        </h3>

                        <p>
                            Send, receive and manage
                            your skill exchange requests.
                        </p>

                        <span className="card-link">
                            Manage requests →
                        </span>

                    </Link>


                    {/* Connections */}

                    <Link
                        to="/connections"
                        className="dashboard-card"
                    >

                        <div className="dashboard-card-top">

                            <div className="dashboard-card-icon">
                                👥
                            </div>

                            <span className="arrow">
                                →
                            </span>

                        </div>

                        <h3>
                            My Connections
                        </h3>

                        <p>
                            Chat and exchange knowledge
                            with your connections.
                        </p>

                        <span className="card-link">
                            View connections →
                        </span>

                    </Link>


                    {/* Profile */}

                    <Link
                        to="/profile"
                        className="dashboard-card"
                    >

                        <div className="dashboard-card-top">

                            <div className="dashboard-card-icon">
                                👤
                            </div>

                            <span className="arrow">
                                →
                            </span>

                        </div>

                        <h3>
                            My Profile
                        </h3>

                        <p>
                            Update your information,
                            skills and learning goals.
                        </p>

                        <span className="card-link">
                            View profile →
                        </span>

                    </Link>

                </div>

            </section>


            {/* How it works */}

            <section className="dashboard-how">

                <div className="dashboard-section-title">

                    <div>
                        <h2>
                            How SkillSwap Works
                        </h2>

                        <p>
                            Exchange knowledge in three
                            simple steps.
                        </p>
                    </div>

                </div>


                <div className="how-grid">

                    <div className="how-card">

                        <div className="step-number">
                            01
                        </div>

                        <div>
                            <h3>
                                Find
                            </h3>

                            <p>
                                Search for students who
                                have the skills you want
                                to learn.
                            </p>
                        </div>

                    </div>


                    <div className="how-card">

                        <div className="step-number">
                            02
                        </div>

                        <div>
                            <h3>
                                Connect
                            </h3>

                            <p>
                                Send a request and connect
                                with the right student.
                            </p>
                        </div>

                    </div>


                    <div className="how-card">

                        <div className="step-number">
                            03
                        </div>

                        <div>
                            <h3>
                                Exchange
                            </h3>

                            <p>
                                Chat and exchange knowledge
                                with your connection.
                            </p>
                        </div>

                    </div>

                </div>

            </section>


            {/* Bottom CTA */}

            <section className="dashboard-cta">

                <div>

                    <h2>
                        Ready to learn something new?
                    </h2>

                    <p>
                        Find a student and start your
                        next skill exchange.
                    </p>

                </div>

                <Link
                    to="/find-students"
                    className="dashboard-cta-btn"
                >
                    Find Students →
                </Link>

            </section>

        </main>
    );
}

export default Dashboard;