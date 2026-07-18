import axios from "axios";
import { toast } from "sonner";
import { getCookie } from "./cookies.utils";

const isProduction = process.env.NEXT_PUBLIC_PROD === "true";


const BASE_URL = isProduction ? process.env.NEXT_PUBLIC_BASE_URL_PROD : process.env.NEXT_PUBLIC_BASE_URL_LOCAL;

const MAX_RETRIES = 10;
const RETRY_INTERVAL = 100;

// Logout Handler (Centralized)
const logoutUser = () => {
    toast.error("Session expired, please sign in again");
    localStorage.clear();
    window.location.href = "/sign-in";
};

export const authApi = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true,
});

export const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true,
});

// Request Interceptor
api.interceptors.request.use((config) => {
    try {
        // The app and API are on different sites in production, so the auth
        // cookie is a blocked third-party cookie. We send the token in the
        // Authorization header instead, which works in every browser.
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
        if (token) config.headers.Authorization = `Bearer ${token}`;
    } catch (error) {
        console.error("Failed to attach auth token:", error);
    }
    return config;
}, (error) => Promise.reject(error));

// Response Interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            console.warn("401 Unauthorized detected, logging out...");
            logoutUser();
        }
        return Promise.reject(error);
    }
);

const waitForToken = () => {
    let retries = 0;
    return new Promise((resolve, reject) => {
        const interval = setInterval(() => {
            const token = getCookie("token");
            console.log("token", token)
            // const token = window.localStorage.getItem("token");
            if (token || retries >= MAX_RETRIES) {
                clearInterval(interval);
                if (token) {
                    resolve(token);
                } else {
                    reject(new Error("No token found after max retries"));
                    logoutUser();
                }
            }
            retries++;
        }, RETRY_INTERVAL);
    });
};

export const handleApiError = (error) => {
    const defaultErrorMessage = "Hmmm... something seems to have gone wrong. Please try again later.";
    console.error("API Error", error);
    return {
        success: false,
        err: {
            message: error.response?.data?.message || defaultErrorMessage,
            status: error.response?.status || 500,
            error: error.response?.data?.error,
        },
    }
}