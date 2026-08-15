import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/users`;

const getAuthConfig = () => {
    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

// Get current user's profile
export const getProfile = async () => {
    const response = await axios.get(
        `${API_URL}/profile`,
        getAuthConfig()
    );

    return response.data;
};

// Update current user's profile
export const updateProfile = async (profileData) => {
    const response = await axios.put(
        `${API_URL}/profile`,
        profileData,
        getAuthConfig()
    );

    return response.data;
};

// Find students
export const findStudents = async (skill, search) => {
    const params = {};

    if (skill) {
        params.skill = skill;
    }

    if (search) {
        params.search = search;
    }

    const response = await axios.get(
        `${API_URL}/find`,
        {
            ...getAuthConfig(),
            params
        }
    );

    return response.data;
};

// Get student by ID
export const getStudentById = async (id) => {
    const response = await axios.get(
        `${API_URL}/${id}`,
        getAuthConfig()
    );

    return response.data;
};