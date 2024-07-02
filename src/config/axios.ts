import axios from "axios";
import { getAccessToken } from "src/utils/tokens";

const API_BASE_URL = process.env.VITE_API_URL;

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Access-Control-Allow-Credentials': '*' }
});

// Adds jwt access token to request headers (if token exists)
api.interceptors.request.use(
    async (config) => {
        const accessToken = getAccessToken();
        
        if(accessToken) {
            config.headers.Authorization = 'Bearer ${accessToken}';    
        }

        console.log(config)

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