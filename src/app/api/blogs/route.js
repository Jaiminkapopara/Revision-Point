import { NextResponse } from "next/server";
import { zenblog } from "@/lib/zenblog";

export async function GET(request) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const limit = parseInt(searchParams.get("limit")) || 20;
    const page = parseInt(searchParams.get("page")) || 1;

    console.log("limit", limit)
    console.log("page", page)

    // Offset calculation
    const offset = (page - 1) * limit;

    const data = await zenblog.posts.list({ limit, offset });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch blogs", detail: error.message },
      { status: 500 }
    );
  }
}