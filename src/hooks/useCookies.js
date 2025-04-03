"use client";

import { useEffect, useState } from "react";

export const useCookies = () => {
    const [cookies, setCookies] = useState({});

    // Function to parse all cookies
    const getAllCookies = () => {
        return document.cookie.split("; ").reduce((acc, cookie) => {
            const [name, value] = cookie.split("=");
            acc[name] = decodeURIComponent(value);
            return acc;
        }, {});
    };

    // Function to get a specific cookie
    const getCookie = (name) => {
        return cookies[name] || null;
    };

    // Function to update (set) a cookie
    const setCookie = (name, value, days = 7) => {
        const expires = new Date();
        expires.setDate(expires.getDate() + days);
        document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires.toUTCString()}; path=/;`;
        setCookies(getAllCookies()); // Update state after setting cookie
    };

    // Function to delete a cookie
    const removeCookie = (name) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
        setCookies(getAllCookies()); // Update state after removing cookie
    };

    useEffect(() => {
        setCookies(getAllCookies()); // Initialize cookies state
    }, []);

    return { cookies, getCookie, setCookie, removeCookie };
};
