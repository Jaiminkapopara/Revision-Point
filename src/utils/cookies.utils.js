export const getAllCookies = () => {
    return document.cookie.split("; ").reduce((acc, cookie) => {
        const [name, value] = cookie.split("=");
        acc[name] = decodeURIComponent(value);
        return acc;
    }, {});
};

export const getCookie = (name) => {
    console.log("document.cookie", document.cookie)
    const match = document.cookie
        .split("; ")
        .find(cookie => cookie.startsWith(`${name}=`));
    console.log("match", match)

    return match ? decodeURIComponent(match.split("=")[1]) : null;
};

export const setCookie = (name, value, days = 7) => {
    const expires = new Date();
    expires.setDate(expires.getDate() + days);
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires.toUTCString()}; path=/;`;
};

export const removeCookie = (name) => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};
