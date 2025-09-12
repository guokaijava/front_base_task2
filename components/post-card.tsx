import { delArticle } from "@/lib/db"
import { ArticleForm } from "@/type"
import { Button, Card } from "@arco-design/web-react"
import { access } from "fs"
import Link from "next/link"
import { ReactNode } from "react"
import { useCookies } from "react-cookie"


interface PostCardProps {
  post: ArticleForm
}

export function PostCard({ post }: PostCardProps) {
  const [cookies] = useCookies(['authToken']);

  const HandleDel = async (id:string) =>{

    await delArticle(id)
    alert("删除成功")
  }

  const renderActions = (post:ArticleForm) => {
    const actions: ReactNode[] = []
    if (cookies.authToken?.real_name) { // 有登录用户有新增/编辑 
      actions.push(
        <span className='icon-hover'>
          <Link href={`/blog/edit/${post.id}`} >
          编辑
          </Link>
        </span>,
      )
      actions.push(
        <span className='icon-hover' onClick={()=>HandleDel(post.id!)}>
          删除
        </span>,
      )
    }
    return actions
  }
  return (
    <Card className="flex flex-col h-full"
      title={post.title}
      extra={<Link href={`/blog/${post.id}`} className="w-full">
        <Button className="w-full">
          全文
        </Button>
      </Link>}
      actions={renderActions(post)}
    >
      <div style={{minHeight:300}}>{post.content}</div>
    </Card>
  )
}