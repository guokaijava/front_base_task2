"use client"
import { PostFetcher } from "@/utils/fetcher";
import { FormInstance, Spin, Select, Card, Form, Input, Button } from "@arco-design/web-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCookies } from "react-cookie";
import useSWRMutation from "swr/mutation";
import { ArrowLeft } from "lucide-react"
import FormItem from "@arco-design/web-react/es/Form/form-item";
import { getArticleById } from "@/lib/db";
import { ArticleForm } from "@/type";
const Option = Select.Option;
const options = [{ label: "Java", value: "1" }, { label: "Javascript", value: "2" }];

export default function Edit({ params }: { params: { slug: string } }) {

    const [loading, setLoading] = useState(false);
    const formRef = useRef<FormInstance>(null)
    const SelRef = useRef()
    const router = useRouter();
    const { trigger, isMutating } = useSWRMutation(
        '/api/articles',
        PostFetcher
    );
    const [cookies] = useCookies(['authToken'])
    const handleSubmit = async (values:ArticleForm) => {
        if (formRef.current) {
            try {
                await formRef.current.validate();
                setLoading(true)
                const dd = await trigger({
                    ...values,
                    id: params.slug,
                    author: cookies.authToken.real_name
                });
               
                alert("保存成功")
                router.push('/')
                setLoading(false)
            } catch {

            }
        }
    }
    useEffect(() => {
        loadArticle()
    }, [])
    const loadArticle = async () => {
        const db = await getArticleById(params.slug) as [ArticleForm]
        if (db?.length > 0) {
            const data = db[0]
            formRef.current?.setFieldValue('title',data.title)
            formRef.current?.setFieldValue('id',data.id)
            formRef.current?.setFieldValue('content',data.content)
            formRef.current?.setFieldValue('category',data.category)
        }
    }
    return <>
        <Spin
            loading={loading}
            tip="保存中..."
            style={{ display: 'block', marginTop: 8, }}
        >

            <div className="container mx-auto px-4 py-8">
                <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    返回首页
                </Link>
                <Card title="编辑文章">
                    <div className="flex flex-1 justify-center">
                        <Form style={{ width: 800 }} ref={formRef} onSubmit={handleSubmit}>
                            <FormItem label='标题' field='title' rules={[{ required: true, message: '标题不能为空' }]}>
                                <Input placeholder='请输入标题' />
                            </FormItem>
                            <FormItem label='内容' field='content' rules={[{ required: true, message: '内容不能为空' }]}>
                                <Input.TextArea placeholder='请输入内容' rows={10} />
                            </FormItem>
                            <FormItem label='分类' field='category' rules={[{ required: true, message: '分类必须选择' }]}>
                                <Select placeholder='请选择分类' >
                                    {options.map((option) => (
                                        <Option key={option.value} value={option.value}>
                                            {option.label}
                                        </Option>
                                    ))}
                                </Select>
                            </FormItem>
                            <FormItem wrapperCol={{ offset: 5 }}>
                                <Button type='primary' htmlType='submit'>保存</Button>
                            </FormItem>
                        </Form>
                    </div>
                </Card>
            </div>
        </Spin>
    </>
}