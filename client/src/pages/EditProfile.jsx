import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getProfile,
    updateProfile
} from "../services/userService";

function EditProfile() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        department: "",
        year: "",
        bio: "",
        skillsToTeach: "",
        skillsToLearn: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const loadProfile = async () => {
            try {
                const data = await getProfile();

                setFormData({
                    name: data.name || "",
                    department: data.department || "",
                    year: data.year || "",
                    bio: data.bio || "",
                    skillsToTeach:
                        data.skillsToTeach?.join(", ") || "",
                    skillsToLearn:
                        data.skillsToLearn?.join(", ") || ""
                });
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

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const data = {
                name: formData.name,
                department: formData.department,
                year: formData.year,
                bio: formData.bio,

                skillsToTeach:
                    formData.skillsToTeach
                        .split(",")
                        .map((skill) => skill.trim())
                        .filter(Boolean),

                skillsToLearn:
                    formData.skillsToLearn
                        .split(",")
                        .map((skill) => skill.trim())
                        .filter(Boolean)
            };

            await updateProfile(data);

            setSuccess(
                "Profile updated successfully!"
            );

            setTimeout(() => {
                navigate("/profile");
            }, 800);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update profile"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <main className="page">
                <div className="status-message">
                    Loading profile...
                </div>
            </main>
        );
    }

    return (
        <main className="page">

            <div className="page-header">
                <h1>Edit Profile ✏️</h1>

                <p>
                    Keep your information and skills
                    up to date.
                </p>
            </div>

            <form
                className="edit-profile-card"
                onSubmit={handleSubmit}
            >

                <div className="form-section">

                    <h2>Basic Information</h2>

                    <label>
                        Name
                    </label>

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                    />

                    <div className="form-row">

                        <div>
                            <label>
                                Department
                            </label>

                            <input
                                type="text"
                                name="department"
                                value={
                                    formData.department
                                }
                                onChange={handleChange}
                                placeholder="e.g. CSD"
                            />
                        </div>

                        <div>
                            <label>
                                Year
                            </label>

                            <input
                                type="number"
                                name="year"
                                value={formData.year}
                                onChange={handleChange}
                                placeholder="e.g. 2"
                                min="1"
                                max="4"
                            />
                        </div>

                    </div>

                    <label>
                        Bio
                    </label>

                    <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                        placeholder="Tell other students about yourself..."
                    />

                </div>

                <div className="form-divider" />

                <div className="form-section">

                    <h2>Skills</h2>

                    <p className="form-help">
                        Separate multiple skills with
                        commas.
                    </p>

                    <label>
                        Skills I Can Teach
                    </label>

                    <input
                        type="text"
                        name="skillsToTeach"
                        value={
                            formData.skillsToTeach
                        }
                        onChange={handleChange}
                        placeholder="Java, DSA, React"
                    />

                    <label>
                        Skills I Want to Learn
                    </label>

                    <input
                        type="text"
                        name="skillsToLearn"
                        value={
                            formData.skillsToLearn
                        }
                        onChange={handleChange}
                        placeholder="Node.js, Python, MongoDB"
                    />

                </div>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="success-message">
                        ✓ {success}
                    </div>
                )}

                <div className="form-actions">

                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={() =>
                            navigate("/profile")
                        }
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={saving}
                    >
                        {saving
                            ? "Saving..."
                            : "Save Changes"}
                    </button>

                </div>

            </form>

        </main>
    );
}

export default EditProfile;