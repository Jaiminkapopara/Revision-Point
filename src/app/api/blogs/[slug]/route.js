import { NextResponse } from "next/server";
import { zenblog } from "@/lib/zenblog";

// https://zenblog.com/api/public/blogs/:blogId/posts/:slug

export async function GET(_, { params }) {
  const { slug } = await params;

  try {
    const post = await zenblog.posts.get({ slug });
    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch blog", detail: error.message },
      { status: 500 }
    );
  }
}
