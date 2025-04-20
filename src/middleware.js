import { NextResponse } from "next/server";

export function middleware(request) {
    const token = request.cookies.get("token")?.value;
    const pathname = request.nextUrl.pathname;
    const uerData = { user_type: "admin"}

    console.log("request", request)
    console.log("token", token)
    console.log("pathname", pathname)
    console.log("uerData", uerData)

    // ✅ Protect Admin Routes
    if (pathname.startsWith("/admin")) {
        if (!token) {
            return NextResponse.redirect(new URL("/sign-in", request.url));
        }else if(uerData.user_type !== "admin"){
            return NextResponse.redirect(new URL("/", request.url));
        }
    }

    // ✅ Prevent Logged-in Users from Visiting Login or Signup
    if (pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up")) {
        if (token) {
            return NextResponse.redirect(new URL("/", request.url));
        }
    }

    return NextResponse.next(); // Allow request to proceed
}

// ✅ Define Matchers (Only Runs Middleware for These Routes)
export const config = {
    matcher: ["/admin/:path*", "/sign-in", "/sign-up"],
};
