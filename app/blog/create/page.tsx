"use client"
import { ArticleForm } from "@/type";
import { PostFetcher } from "@/utils/fetcher";
import { Button, Card, Form, FormInstance, Input, Select, Spin } from "@arco-design/web-react";
import FormItem from "@arco-design/web-react/es/Form/form-item";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useCookies } from "react-cookie";
import useSWRMutation from "swr/mutation";
import { ArrowLeft } from "lucide-react"
import Link from "next/link";
import ReactMarkdown from "react-markdown";
const Option = Select.Option;
const options = [{ label: "Java", value: "1" }, { label: "Javascript", value: "2" }];

export default function Create() {
    const [loading, setLoading] = useState(false);
    const formRef = useRef<FormInstance>(null)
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
                    author: cookies.authToken.real_name
                });
                alert("保存成功")
                router.push('/')
                setLoading(false)
            } catch {

            }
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
                <Card title="创建新文章">
                    <div className="flex flex-1 justify-center">
                        <Form style={{ width: 800 }} ref={formRef} onSubmit={handleSubmit}>
                            <FormItem label='标题' field='title' rules={[{ required: true, message: '标题不能为空' }]}>
                                <Input placeholder='请输入标题' />
                            </FormItem>
                            <FormItem label='内容' field='content' rules={[{ required: true, message: '内容不能为空' }]}>
                                {/* <Input.TextArea placeholder='请输入内容' rows={10} /> */}
                                <MarkdownRenderer content={"# Hi, *Pluto*!"}/>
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

const MarkdownRenderer = ({ content }:{content:string}) => {
    console.log(5555)
    return <ReactMarkdown>
        {content}
    </ReactMarkdown>
}