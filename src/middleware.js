import { NextResponse } from "next/server";

export function middleware(request) {
    // let token = request.cookies.get("token")?.value;
    // const pathname = request.nextUrl.pathname;
    // const uerData = { user_type: "admin" }

    // const env = process.env.NODE_ENV;
    // // fallback to _vercel_jwt if hosted on Vercel and token is missing
    // const host = request.headers.get("host") || "";
    // const isVercelHost = host.includes(".vercel.app");
    // const cookieHeader = request.headers.get("cookie") || "";
    // const vercelJwtMatch = cookieHeader.match(/_vercel_jwt=([^;]+)/);
    // const vercelJwt = vercelJwtMatch ? vercelJwtMatch[1] : null;

    // console.log("isVercelHost", isVercelHost)
    // console.log("cookieHeader", cookieHeader)
    // console.log("vercelJwtMatch", vercelJwtMatch)
    // console.log("vercelJwt", vercelJwt)

    // if (env === "production" && isVercelHost && !token && vercelJwt) {
    //     token = vercelJwt;
    // }

    // console.log("request", request)
    // console.log("token", token)
    // console.log("pathname", pathname)
    // console.log("uerData", uerData)

    // // ✅ Protect Admin Routes
    // if (pathname.startsWith("/admin")) {
    //     if (!token) {
    //         return NextResponse.redirect(new URL("/sign-in", request.url));
    //     } else if (uerData.user_type !== "admin") {
    //         return NextResponse.redirect(new URL("/", request.url));
    //     }
    // }

    // // ✅ Prevent Logged-in Users from Visiting Login or Signup
    // if (pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up")) {
    //     if (token) {
    //         return NextResponse.redirect(new URL("/", request.url));
    //     }
    // }

    return NextResponse.next(); // Allow request to proceed
}

// ✅ Define Matchers (Only Runs Middleware for These Routes)
export const config = {
    matcher: ["/admin/:path*", "/sign-in", "/sign-up"],
};
