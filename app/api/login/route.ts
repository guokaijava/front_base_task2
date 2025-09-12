import { Login } from "@/lib/db";
import type { NextRequest } from 'next/server'

export async function POST(request:NextRequest) {
  const data = await request.json();
  const dd =  await Login(data)
  return Response.json(dd);
}
