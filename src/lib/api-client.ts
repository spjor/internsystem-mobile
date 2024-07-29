import axios from 'axios';
import env from 'src/config/env';
import { clearAccessToken, getAccessToken } from 'src/util/token-storage';
import router from 'src/router';

const api = axios.create({
    baseURL: env.API_URL,
    headers: { 'Access-Control-Allow-Credentials': '*' },
});

/* Adds jwt access token to request headers (if token exists) */
api.interceptors.request.use(
    async (config) => {
        console.log(config.data);
        
        const accessToken = getAccessToken();

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
    },
    (error) => Promise.reject(error),
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.log(error);
        
        if (error.response && error.response.status === 401) {
            // Handle token expiration here (e.g., logout, refresh token)
            clearAccessToken();
            router.navigate('/login');
        }

        return Promise.reject(error);
    },
);


export default api;
