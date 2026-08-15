import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                SkillSwap
            </Link>

            {isAuthenticated && (
                <div className="nav-links">
                    <Link to="/dashboard">
                        Dashboard
                    </Link>

                    <Link to="/find-students">
                        Find Students
                    </Link>

                    <Link to="/requests">
                        Requests
                    </Link>

                    <Link to="/connections">
                        Connections
                    </Link>

                    <Link to="/profile">
                        {user?.name || "Profile"}
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="logout-btn"
                    >
                        Logout
                    </button>
                </div>
            )}

            {!isAuthenticated && (
                <div className="nav-links">
                    <Link to="/login">
                        Login
                    </Link>

                    <Link to="/register">
                        Register
                    </Link>
                </div>
            )}
        </nav>
    );
}

export default Navbar;