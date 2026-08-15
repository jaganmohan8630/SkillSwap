import { Link } from "react-router-dom";

function Home() {
    return (
        <main className="home-page">

            {/* Hero */}

            <section className="hero">

                <div className="hero-content">

                    <div className="hero-badge">
                        🎓 Built for Students
                    </div>

                    <h1>
                        Learn Skills.
                        <br />
                        <span>Share Skills.</span>
                    </h1>

                    <p>
                        SkillSwap connects students who
                        want to learn with students who
                        can teach.
                    </p>

                    <div className="hero-buttons">

                        <Link
                            to="/register"
                            className="primary-btn"
                        >
                            Get Started →
                        </Link>

                        <Link
                            to="/login"
                            className="secondary-btn"
                        >
                            Login
                        </Link>

                    </div>

                </div>

            </section>


            {/* How it works */}

            <section className="how-section">

                <div className="section-title">

                    <h2>
                        How SkillSwap Works
                    </h2>

                    <p>
                        Learning becomes easier when
                        students help each other.
                    </p>

                </div>

                <div className="feature-grid">

                    <div className="feature-card">

                        <div className="feature-icon">
                            👤
                        </div>

                        <h3>
                            Create Your Profile
                        </h3>

                        <p>
                            Tell others what you can
                            teach and what you want
                            to learn.
                        </p>

                    </div>

                    <div className="feature-card">

                        <div className="feature-icon">
                            🔍
                        </div>

                        <h3>
                            Find Students
                        </h3>

                        <p>
                            Discover students who
                            have the skills you're
                            looking for.
                        </p>

                    </div>

                    <div className="feature-card">

                        <div className="feature-icon">
                            🤝
                        </div>

                        <h3>
                            Connect & Learn
                        </h3>

                        <p>
                            Send a request, connect,
                            and start learning through
                            real-time chat.
                        </p>

                    </div>

                </div>

            </section>


            {/* Features */}

            <section className="features-section">

                <div className="section-title">

                    <h2>
                        Everything You Need
                    </h2>

                </div>

                <div className="mini-features">

                    <div>
                        🔐
                        <strong>
                            Secure Authentication
                        </strong>
                    </div>

                    <div>
                        🎯
                        <strong>
                            Skill Discovery
                        </strong>
                    </div>

                    <div>
                        🤝
                        <strong>
                            Skill Requests
                        </strong>
                    </div>

                    <div>
                        💬
                        <strong>
                            Real-time Chat
                        </strong>
                    </div>

                    <div>
                        🟢
                        <strong>
                            Online Status
                        </strong>
                    </div>

                    <div>
                        💾
                        <strong>
                            Message History
                        </strong>
                    </div>

                </div>

            </section>


            {/* CTA */}

            <section className="cta-section">

                <h2>
                    Have a skill to share?
                </h2>

                <p>
                    Someone on campus is probably
                    looking for exactly what you know.
                </p>

                <Link
                    to="/register"
                    className="primary-btn"
                >
                    Join SkillSwap →
                </Link>

            </section>


            {/* Footer */}

            <footer className="home-footer">
                <strong>SkillSwap</strong>

                <span>
                    Student Skill Exchange Platform
                </span>
            </footer>

        </main>
    );
}

export default Home;