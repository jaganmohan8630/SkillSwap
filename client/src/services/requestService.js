import axios from "axios";

const API_URL =
    `${import.meta.env.VITE_API_URL}/api/requests`;
    
const getAuthConfig = () => {
    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

export const sendRequest = async (requestData) => {
    const response = await axios.post(
        API_URL,
        requestData,
        getAuthConfig()
    );

    return response.data;
};

export const getReceivedRequests = async () => {
    const response = await axios.get(
        `${API_URL}/received`,
        getAuthConfig()
    );

    return response.data;
};

export const getSentRequests = async () => {
    const response = await axios.get(
        `${API_URL}/sent`,
        getAuthConfig()
    );

    return response.data;
};

export const updateRequestStatus = async (id, status) => {
    const response = await axios.put(
        `${API_URL}/${id}`,
        { status },
        getAuthConfig()
    );

    return response.data;
};