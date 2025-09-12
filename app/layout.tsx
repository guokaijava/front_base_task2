"use client";
import "@arco-design/web-react/dist/css/arco.css";
import "../styles/globals.css";
import { Navigation } from "@/components/navigation";
import { CookiesProvider } from 'react-cookie'
import { ConfigProvider } from "@arco-design/web-react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ConfigProvider>
      <CookiesProvider>
        <html lang="en">
          <body>
            <div className="flex flex-col min-h-screen">
              <Navigation />
              <main className="flex-1">{children}</main>
              <footer className="border-t py-6">
                <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                  © {new Date().getFullYear()} 博客系统. 保留所有权利.
                </div>
              </footer>
            </div>
          </body>
        </html>
      </CookiesProvider>
    </ConfigProvider>
  );
}
