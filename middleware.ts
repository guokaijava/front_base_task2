import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { UserInfo } from './type'

export async function middleware(request: NextRequest) {
  // 1. 定义公共路径
  const publicPaths = ['/login', '/signup', '/api/auth']
  
  // 2. 获取会话令牌
  const token = JSON.parse(request.cookies.get('authToken')?.value || '{}') as UserInfo

  // 3. 调试日志
  console.log('[Middleware] Path:', request.nextUrl.pathname)
  console.log('[Middleware] Session:', token )
  

  if(publicPaths.some(path => request.nextUrl.pathname.startsWith(path))) {
    return NextResponse.next()
  }
  // 4. 验证逻辑
  if (!token.real_name){
    const loginUrl = new URL('/login', request.url)
    return NextResponse.redirect(loginUrl)
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/blog/:path*'
  ]
}
