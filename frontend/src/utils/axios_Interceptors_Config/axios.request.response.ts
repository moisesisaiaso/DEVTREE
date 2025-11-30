import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export const axiosApi = axios.create({
    baseURL: API_URL,
});

axiosApi.interceptors.request.use((config) => {
    const token = localStorage.getItem("ACCESS_TOKEN");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

//axiosApi.interceptors.response.use();
