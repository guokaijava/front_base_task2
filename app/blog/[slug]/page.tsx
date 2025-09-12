/* eslint-disable react/no-children-prop */
"use client"
import { Button } from "@arco-design/web-react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import ReactMarkdown from "react-markdown"
import rehypeSanitize from 'rehype-sanitize'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'
import rehypeExternalLinks from 'rehype-external-links'
import { Light  as SyntaxHighlighter } from 'react-syntax-highlighter';
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript'
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript'
import html from 'react-syntax-highlighter/dist/esm/languages/prism/markup'
import css from 'react-syntax-highlighter/dist/esm/languages/prism/css'
import { useState } from "react"
// 导入主题
import { oneDark, materialLight } from 'react-syntax-highlighter/dist/esm/styles/prism'

SyntaxHighlighter.registerLanguage('javascript', javascript)
SyntaxHighlighter.registerLanguage('typescript', typescript)
SyntaxHighlighter.registerLanguage('html', html)
SyntaxHighlighter.registerLanguage('css', css)

export default function Detail({ params }: { params: { slug: string } }) {
  
    const post = {
    id: 2,
    title: "使用 Tailwind CSS 加速你的开发流程",
    content: `<div>
      <p>Tailwind CSS 是一个实用优先的 CSS 框架，它可以帮助你快速构建现代网站，而无需离开你的 HTML。</p>
      <h2>Tailwind CSS 的优势</h2>
      <p>Tailwind CSS 提供了一种不同的方法来设计网站：</p>
      <ul>
        <li>无需编写自定义 CSS</li>
        <li>使用预定义的实用类</li>
        <li>高度可定制</li>
        <li>响应式设计变得简单</li>
        <li>暗模式支持</li>
      </ul>
      <h2>安装 Tailwind CSS</h2>
      <p>要在你的项目中安装 Tailwind CSS，你可以使用 npm：</p>
      <pre>
      <code className="language-javascript">
      npm install -D tailwindcss postcss autoprefixer
      npx tailwindcss init -p</code></pre>
      <h2>配置 Tailwind CSS</h2>
      <p>安装后，你需要配置 Tailwind 以扫描你的 HTML 文件中的类：</p>
      <pre><code className="language-javascript">
      // tailwind.config.js
      module.exports = {
        content: [
          "./pages/**/*.{js,ts,jsx,tsx}",
          "./components/**/*.{js,ts,jsx,tsx}",
        ],
        theme: {
          extend: {},
        },
        plugins: [],
      }
      </code></pre>
      <h2>在你的 CSS 中添加 Tailwind 指令</h2>
      <p>在你的主 CSS 文件中，添加 Tailwind 指令：</p>
      <pre><code className="language-css">
      @tailwind base;
      @tailwind components;
      @tailwind utilities;
      </code></pre>
      <h2>使用 Tailwind 类</h2>
      <p>现在你可以在你的 HTML 中使用 Tailwind 类：</p>
      <pre><code className="language-html">
      &lt;div class="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md flex items-center space-x-4"&gt;
        &lt;div&gt;
          &lt;div class="text-xl font-medium text-black"&gt;Tailwind CSS&lt;/div&gt;
          &lt;p class="text-gray-500"&gt;使用 Tailwind CSS 加速你的开发流程&lt;/p&gt;
        &lt;/div&gt;
      &lt;/div&gt;
      </code></pre>
      <h2>结论</h2>
      <p>Tailwind CSS 是一个强大的工具，可以帮助你更快地构建网站。通过其实用优先的方法，你可以创建独特且响应式的设计，而无需编写自定义 CSS。</p>
    </div>`,
    date: "2023-04-15",
    author: "李华",
    slug: "speed-up-development-with-tailwind",
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">文章未找到</h1>
        <p className="mb-6">抱歉，我们找不到您请求的文章。</p>
        <Link href="/">
          <Button>返回首页</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        返回首页
      </Link>

      <article className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
          <div className="text-muted-foreground">
            {post.date} · {post.author}
          </div>
        </header>

        
        {/* <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} /> */}
        <MarkdownRenderer content={post.content}/>
      </article>
    </div>
  )
}

const MarkdownRenderer = ({ content }:{content:string}) => {
    return <ReactMarkdown
      rehypePlugins={[rehypeRaw,rehypeSanitize]}
      components={{
        div: ({ node, ...props }) => (
          <div {...props} className="custom-container" />
        ),
        h2: ({ ...props }) => (
          <h1 className="text-3xl font-bold mb-6 mt-12 border-b" {...props} />
        ),
        code({ className, children }) {
          const match = /language-(\w+)/.exec(className || '')
          return match ? (
            <CodeBlock
              language={match[1]}
              codeString={String(children)}
            />
          ) : (
            // eslint-disable-next-line react/no-children-prop
            <code className="p-1 bg-gray-100 dark:bg-gray-800" children={children} />
          )
        },
      }}
    >
        {content}
    </ReactMarkdown>
}
const CodeBlock = ({ language, codeString }:{language:string,codeString:string}) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeString)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('复制失败:', err)
    }
  }

  return (
    
    <div className="code-block">
      <div className="flex justify-between py-2 px-4 bg-gray-100 dark:bg-gray-800">
        <span>{language}</span>
        <button onClick={handleCopy}>
          {copied ? '已复制' : '复制代码'}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        showLineNumbers
        children={codeString}/>
    </div>
  )
}

// https://article.juejin.cn/post/7528478821231575080 