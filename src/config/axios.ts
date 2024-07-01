import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Access-Control-Allow-Credentials': '*' }
});

api.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem('accessToken');
        
        if(accessToken) {
            config.headers.Authorization = 'Bearer ${accessToken}';
            
        }

        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Handle token expiration here (e.g., logout, refresh token)
        }

        return Promise.reject(error);
    }
);

export default api;