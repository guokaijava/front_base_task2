"use client";
import { Button, Menu, PageHeader, Radio } from "@arco-design/web-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
const MenuItem = Menu.Item;
const SubMenu = Menu.SubMenu;

export function Navigation() {
    let selKey = ['1']
    const pathname = usePathname()
    if(pathname=='/about'){
        selKey = ['3']
    }else if(pathname=='/categroy'){
        selKey = ['2']
    }else{
        selKey = ['1']
    }
    return (
        <header className="border-b shadow-2xs">
            <PageHeader
                style={{ background: 'var(--color-bg-2)',padding:0 }}
                title='博客系统'
                subTitle='用supabse + nextjs搭建一个个人文章博客系统'
                extra={
                    <div className='menu-demo'>
                        <Menu mode='horizontal' defaultSelectedKeys={selKey}>
                            <MenuItem key='1'><Link href="/">首页</Link></MenuItem>
                            <MenuItem key='2'><Link href="/categroy">分类</Link></MenuItem>
                            <MenuItem key='3'><Link href="/about">关于</Link></MenuItem>
                        </Menu>
                        <div style={{position:'absolute',right:20,top:10,}}>
                         <Link href="/login">
                            <Button shape='circle' style={{color:'#fff',backgroundColor:'rgb(201,205,212)',fontSize:10,width:40,height:40}}>未登陆</Button>
                        </Link>
                        </div>
                    </div>
                }
            />
        </header>
    )
}