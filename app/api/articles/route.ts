import { createArticle, getArticles } from "@/lib/db";
import { NextRequest } from "next/server";

// 新增文章
export async function POST(request: NextRequest) {
  const data = await request.json();
  const dd = await createArticle(data);
  return Response.json(dd);
}

// 获取文章列表
export async function GET(request: NextRequest) {
   const searchParams = request.nextUrl.searchParams;
  const page = searchParams.get('page'); 
  const dd = await getArticles(Number(page));
  return Response.json(dd);
}
