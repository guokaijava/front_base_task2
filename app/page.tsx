"use client";
import Image from "next/image";
import { Button, Pagination } from "@arco-design/web-react";
import Link from "next/link";
import { PostCard } from "@/components/post-card";
import useSWR from "swr";
import { GetFetcher } from "@/utils/fetcher";
import React, { ReactNode, useEffect, useState } from "react";
import { ArticleForm } from "@/type";


function itemRender(page:number, type:string, originElement:ReactNode) {
  if (type === 'prev') {
    return <a style={{ fontSize: 14, margin: '0 8px' }}>上一页</a>;
  }

  if (type === 'next') {
    return <a style={{ fontSize: 14, margin: '0 8px' }}>下一页</a>;
  }

  return originElement;
}

export default function Home() {
  const [page, setPage] = useState(1);
  // 模拟博客文章数据
  let posts = []

  const { data: articles,error } = useSWR('/api/articles?page='+page, GetFetcher, {
    refreshInterval: 30000 // 30秒刷新
  })
  posts = articles?.data
  const total:number = articles?.count
  
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">我的博客</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">分享关于 Web 开发、设计和技术的见解和教程</p>
        </div>

        <div className="flex justify-center mb-8">
          <Link href="/blog/create">
            <Button size="large">创建新文章</Button>
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">最新文章</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts?.length > 0 ? posts.map((post:ArticleForm) => (
            <PostCard key={post.id} post={post} />
          )) : null}
        </div>
        <div style={{ marginTop: 20 }} className="flex flex-1 justify-center">
          <Pagination current={page} pageSize={3} onChange={setPage} itemRender={itemRender} total={total} />
        </div>
      </section>
    </div>
  );
}
